#!/usr/bin/env bash
set -euo pipefail
ARCHIVE="${1:-}"
EXPECTED_SHA256="${2:-}"
COMMIT="${3:-}"
PROCESS_GATE="${4:-120}"
REMOTE_ROOT="${5:-}"
[[ "$REMOTE_ROOT" =~ ^/home/[A-Za-z0-9._-]+/studyjatra$ ]] || { printf 'Deploy failed: invalid remote root\n' >&2; exit 1; }
APP_HOME="$REMOTE_ROOT"
INCOMING="${APP_HOME}/incoming"
SHORT_COMMIT="${COMMIT:0:12}"
SITE_URL="https://studyjatra.bandb.academy"
ACCOUNT_NAME="${REMOTE_ROOT#/home/}"
ACCOUNT_NAME="${ACCOUNT_NAME%/studyjatra}"
NODE_BIN="/home/${ACCOUNT_NAME}/nodevenv/studyjatra/current/22/bin/node"
SELECTOR_CONFIG="/home/${ACCOUNT_NAME}/.cl.selector/node-selector.json"
SELECTOR_APP="studyjatra/current"
SELECTOR_BIN="$(command -v cloudlinux-selector || true)"
CURRENT="${APP_HOME}/current"

fail(){ printf 'Deploy failed: %s\n' "$1" >&2; exit 1; }
safe(){ [[ -n "${1:-}" && "$1" == "${APP_HOME}/"* && "$1" != "${APP_HOME}/" ]] || fail "unsafe path"; }
account_process_count(){ ps -u "$(id -un)" -L --no-headers 2>/dev/null | wc -l | tr -d ' '; }
app_pids(){
  local link pid target
  for link in /proc/[0-9]*/cwd; do
    pid="${link#/proc/}"; pid="${pid%/cwd}"
    [[ "$pid" =~ ^[0-9]+$ ]] || continue
    target="$(readlink "$link" 2>/dev/null || true)"
    [[ "$target" == "$CURRENT" ]] && printf '%s\n' "$pid"
  done
}
app_process_count(){ local pids; pids="$(app_pids)"; printf '%s\n' "$pids" | awk 'NF{n++} END{print n+0}'; }
wait_for_zero(){ local attempt; for attempt in 1 2 3 4 5 6 7 8 9 10 11 12; do [[ "$(app_process_count)" -eq 0 ]] && return 0; sleep 2; done; return 1; }
# Passenger can take a little longer to fork a fresh Node process after an
# immutable release swap on a busy shared host. Keep the exact-cwd check, but
# give the controlled restart a bounded 60-second readiness window.
# Passenger spawns the app on demand, so each pass also sends one request: with
# no visitors, a freshly started app would otherwise never get a process. The
# response is ignored here; exact_health still decides whether a release is good.
wake_app(){ curl -sS -o /dev/null --max-time 5 "$SITE_URL/api/health" 2>/dev/null || true; }
wait_for_app(){ local attempt; for attempt in $(seq 1 30); do [[ "$(app_process_count)" -gt 0 ]] && return 0; wake_app; [[ "$(app_process_count)" -gt 0 ]] && return 0; sleep 2; done; return 1; }
start_and_wait_for_app(){
  "$SELECTOR_BIN" start --json --interpreter nodejs --app-root "$SELECTOR_APP" >/dev/null || return 1
  wait_for_app && return 0
  # CloudLinux can acknowledge start while Passenger still holds a stale
  # application state after an immutable directory swap. One bounded restart
  # refreshes that state without starting a second application copy.
  "$SELECTOR_BIN" restart --json --interpreter nodejs --app-root "$SELECTOR_APP" >/dev/null || return 1
  wait_for_app
}
cleanup_orphans(){
  local pid pid_list
  pid_list="$(app_pids)"
  [[ -z "$pid_list" ]] && return 0
  for pid in $pid_list; do [[ "$pid" =~ ^[0-9]+$ ]] && kill -TERM "$pid" 2>/dev/null || true; done
  wait_for_zero && return 0
  pid_list="$(app_pids)"
  for pid in $pid_list; do [[ "$pid" =~ ^[0-9]+$ ]] && kill -KILL "$pid" 2>/dev/null || true; done
  wait_for_zero
}
release_commit(){
  [[ -f "$1" ]] || return 1
  "$NODE_BIN" -e 'const fs=require("fs");const r=JSON.parse(fs.readFileSync(process.argv[1],"utf8"));process.exit(/^[0-9a-f]{40}$/.test(r.commit||"")?0:1);' "$1" || return 1
  "$NODE_BIN" -e 'const fs=require("fs");process.stdout.write(JSON.parse(fs.readFileSync(process.argv[1],"utf8")).commit)' "$1"
}
has_valid_stored_release(){
  local manifest
  for manifest in "${APP_HOME}"/releases/*/RELEASE.json; do
    [[ -f "$manifest" ]] || continue
    release_commit "$manifest" >/dev/null && return 0
  done
  return 1
}
exact_health(){
  local expected="${1:-$COMMIT}"
  curl -fsS --max-time 15 "$SITE_URL/api/health?release=$expected" |
    "$NODE_BIN" -e 'let b="";process.stdin.on("data",c=>b+=c);process.stdin.on("end",()=>{try{const h=JSON.parse(b);process.exit(h.status==="ok"&&h.database==="ok"&&h.release===process.argv[1]?0:1)}catch{process.exit(1)}})' "$expected"
}
wait_exact_health(){ local expected="$1" attempt; for attempt in $(seq 1 24); do exact_health "$expected" && return 0; sleep 5; done; return 1; }

[[ "$ARCHIVE" == "${INCOMING}/studyjatra-${SHORT_COMMIT}.tar.gz" ]] || fail "unexpected archive"
[[ "$EXPECTED_SHA256" =~ ^[0-9a-f]{64}$ ]] || fail "invalid checksum"
[[ "$COMMIT" =~ ^[0-9a-f]{40}$ ]] || fail "invalid commit"
[[ "$PROCESS_GATE" =~ ^[0-9]+$ && "$PROCESS_GATE" -gt 0 ]] || fail "invalid process gate"
[[ -x "$NODE_BIN" ]] || fail "Node runtime unavailable"
[[ -f "$SELECTOR_CONFIG" ]] || fail "Node Selector config unavailable"
[[ -n "$SELECTOR_BIN" && -x "$SELECTOR_BIN" ]] || fail "cloudlinux-selector unavailable"
command -v flock >/dev/null || fail "flock unavailable"
[[ "$(sha256sum "$ARCHIVE" | awk '{print $1}')" == "$EXPECTED_SHA256" ]] || fail "checksum mismatch"
COUNT="$(account_process_count)"; [[ "$COUNT" =~ ^[0-9]+$ && "$COUNT" -lt "$PROCESS_GATE" ]] || fail "process capacity gate failed: $COUNT/$PROCESS_GATE"

exec 9>"${APP_HOME}/.deploy.lock"
flock -n 9 || fail "another deployment is active"
ENV_BUFFER=""
cleanup(){ [[ -z "$ENV_BUFFER" ]] || rm -f "$ENV_BUFFER"; }
trap cleanup EXIT

if [[ -f "$CURRENT/RELEASE.json" ]] && "$NODE_BIN" -e 'const fs=require("fs");const r=JSON.parse(fs.readFileSync(process.argv[1],"utf8"));process.exit(r.commit===process.argv[2]?0:1)' "$CURRENT/RELEASE.json" "$COMMIT"; then
  [[ "$(app_process_count)" -gt 0 ]] && exact_health "$COMMIT" || fail "active SHA is unhealthy or stopped"
  rm -f "$ARCHIVE"
  printf 'Release %s already active; no restart required.\n' "$COMMIT"
  exit 0
fi

ENV_BUFFER="$(mktemp "${INCOMING}/selector-env.XXXXXX")"
chmod 600 "$ENV_BUFFER"
"$NODE_BIN" - "$SELECTOR_CONFIG" "$SELECTOR_APP" "$ENV_BUFFER" <<'NODE'
const fs = require('fs')
const config = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))
const environment = config[process.argv[3]]?.env_vars
if (!environment || typeof environment !== 'object') process.exit(1)
const pairs = []
for (const [name, raw] of Object.entries(environment)) {
  if (!/^[A-Z0-9_]+$/.test(name)) process.exit(1)
  const value = typeof raw === 'string' ? raw : typeof raw === 'number' || typeof raw === 'boolean' ? String(raw) : null
  if (value === null || value.includes('\0')) process.exit(1)
  pairs.push(Buffer.from(`${name}\0${value}\0`))
}
fs.writeFileSync(process.argv[4], Buffer.concat(pairs), {mode: 0o600})
NODE
while IFS= read -r -d '' NAME && IFS= read -r -d '' VALUE; do
  [[ "$NAME" =~ ^[A-Z0-9_]+$ ]] || fail "unsafe environment name"
  export "$NAME=$VALUE"
done < "$ENV_BUFFER"
rm -f "$ENV_BUFFER"; ENV_BUFFER=""
for NAME in DATABASE_URL NEXT_PUBLIC_SITE_URL; do [[ -n "${!NAME:-}" ]] || fail "$NAME unavailable"; done

RELEASE="${APP_HOME}/releases/${SHORT_COMMIT}"
STAGE="${APP_HOME}/.deploy-${SHORT_COMMIT}-$$"
PREVIOUS="${APP_HOME}/backups/current-$(date -u +%Y%m%dT%H%M%SZ)"
BOOTSTRAP_BACKUP="${APP_HOME}/backups/bootstrap-current-$(date -u +%Y%m%dT%H%M%SZ)"
for path in "$ARCHIVE" "$RELEASE" "$CURRENT" "$STAGE" "$PREVIOUS" "$BOOTSTRAP_BACKUP"; do safe "$path"; done
mkdir -p "${APP_HOME}/releases" "${APP_HOME}/backups" "$STAGE"
if [[ -e "$RELEASE" ]]; then
  [[ -f "$RELEASE/RELEASE.json" ]] || fail "immutable release exists without a manifest"
  [[ "$(release_commit "$RELEASE/RELEASE.json")" == "$COMMIT" ]] || fail "immutable release exists with a mismatched SHA"
  STALE_RELEASE="${APP_HOME}/backups/failed-staged-${SHORT_COMMIT}-$(date -u +%Y%m%dT%H%M%SZ)"
  safe "$STALE_RELEASE"
  [[ ! -e "$STALE_RELEASE" ]] || fail "stale release quarantine path already exists"
  mv "$RELEASE" "$STALE_RELEASE"
fi
tar -tzf "$ARCHIVE" | while IFS= read -r entry; do [[ "$entry" == studyjatra/* && "$entry" != /* && "$entry" != *"../"* ]] || fail "unsafe archive entry"; done
tar -xzf "$ARCHIVE" -C "$STAGE"
mv "$STAGE/studyjatra" "$RELEASE"; rmdir "$STAGE"
"$NODE_BIN" -e 'const fs=require("fs");const r=JSON.parse(fs.readFileSync(process.argv[1],"utf8"));process.exit(r.commit===process.argv[2]?0:1)' "$RELEASE/RELEASE.json" "$COMMIT" || fail "release manifest mismatch"

PREVIOUS_COMMIT=""
CURRENT_MODE="none"
if [[ -d "$CURRENT" ]]; then
  if PREVIOUS_COMMIT="$(release_commit "$CURRENT/RELEASE.json")"; then
    CURRENT_MODE="release"
    (cd "$CURRENT" && "$NODE_BIN" scripts/db/backup.mjs --output "${APP_HOME}/backups")
  else
    has_valid_stored_release && fail "current release manifest unavailable"
    CURRENT_MODE="bootstrap"
  fi
fi
(cd "$RELEASE" && "$NODE_BIN" scripts/db/migrate.mjs)
HAD_CURRENT=false
HAD_BOOTSTRAP=false
if ! "$SELECTOR_BIN" stop --json --interpreter nodejs --app-root "$SELECTOR_APP" >/dev/null 2>&1; then
  [[ "$(app_process_count)" -eq 0 ]] || fail "Node Selector stop failed"
fi
wait_for_zero || cleanup_orphans || fail "old exact-app processes remain"
[[ "$(app_process_count)" -eq 0 ]] || fail "zero-process gate failed"
if [[ "$CURRENT_MODE" == "release" && -d "$CURRENT" ]]; then
  mv "$CURRENT" "$PREVIOUS"; HAD_CURRENT=true
elif [[ "$CURRENT_MODE" == "bootstrap" && -d "$CURRENT" ]]; then
  mv "$CURRENT" "$BOOTSTRAP_BACKUP"; HAD_BOOTSTRAP=true
fi
if ! mv "$RELEASE" "$CURRENT"; then
  if [[ "$HAD_CURRENT" == true ]]; then
    mv "$PREVIOUS" "$CURRENT"
    start_and_wait_for_app || fail "activation and previous-release start failed"
    wait_exact_health "$PREVIOUS_COMMIT" || fail "activation failed and previous release is unhealthy"
  elif [[ "$HAD_BOOTSTRAP" == true ]]; then
    mv "$BOOTSTRAP_BACKUP" "$CURRENT"
    "$SELECTOR_BIN" start --json --interpreter nodejs --app-root "$SELECTOR_APP" >/dev/null || true
  fi
  fail "activation failed"
fi

rollback(){
  local failed="${APP_HOME}/backups/failed-$(date -u +%Y%m%dT%H%M%SZ)-${SHORT_COMMIT}"
  "$SELECTOR_BIN" stop --json --interpreter nodejs --app-root "$SELECTOR_APP" >/dev/null || true
  wait_for_zero || cleanup_orphans || fail "failed release could not be stopped for rollback"
  [[ "$(app_process_count)" -eq 0 ]] || fail "rollback zero-process gate failed"
  [[ -d "$CURRENT" ]] && mv "$CURRENT" "$failed"
  if [[ "$HAD_CURRENT" == true && -d "$PREVIOUS" ]]; then
    mv "$PREVIOUS" "$CURRENT"
    start_and_wait_for_app || fail "previous release could not restart"
    wait_exact_health "$PREVIOUS_COMMIT" || fail "previous release did not return healthy"
  elif [[ "$HAD_BOOTSTRAP" == true && -d "$BOOTSTRAP_BACKUP" ]]; then
    mv "$BOOTSTRAP_BACKUP" "$CURRENT"
    "$SELECTOR_BIN" start --json --interpreter nodejs --app-root "$SELECTOR_APP" >/dev/null || true
    wait_for_app || true
  fi
}

if ! start_and_wait_for_app; then rollback; fail "app process readiness gate failed; previous release restored"; fi
COUNT="$(account_process_count)"
if ! [[ "$COUNT" =~ ^[0-9]+$ && "$COUNT" -lt "$PROCESS_GATE" ]]; then rollback; fail "post-start process gate failed: $COUNT/$PROCESS_GATE"; fi
for attempt in $(seq 1 24); do
  if exact_health "$COMMIT"; then rm -f "$ARCHIVE"; printf 'Activated %s with Passenger app process group; account count %s/%s.\n' "$COMMIT" "$COUNT" "$PROCESS_GATE"; exit 0; fi
  sleep 5
done
rollback
fail "health check failed; previous release restored"
