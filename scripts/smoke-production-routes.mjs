import { spawn } from "node:child_process";
import path from "node:path";

const port = process.env.ROUTE_SMOKE_PORT ?? "3120";
const baseUrl = `http://127.0.0.1:${port}`;
const nextBin = path.resolve("node_modules", "next", "dist", "bin", "next");
const server = spawn(
  process.execPath,
  [nextBin, "start", "--hostname", "127.0.0.1", "--port", port],
  { stdio: ["ignore", "pipe", "pipe"] },
);

let serverOutput = "";
server.stdout.on("data", (chunk) => {
  serverOutput += chunk.toString();
});
server.stderr.on("data", (chunk) => {
  serverOutput += chunk.toString();
});

function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function fetchWithTimeout(url, timeoutMilliseconds = 15_000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMilliseconds);

  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

async function waitForServer() {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetchWithTimeout(`${baseUrl}/sitemap.xml`, 2_000);
      if (response.ok) {
        return response;
      }
    } catch {
      // The production server is still starting.
    }

    await wait(1_000);
  }

  throw new Error(`Production server did not become ready.\n${serverOutput}`);
}

function getSitemapPaths(xml) {
  const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

  if (!locations.length) {
    throw new Error("Sitemap did not contain any URLs.");
  }

  return locations.map((location) => {
    const url = new URL(location);
    return `${url.pathname}${url.search}`;
  });
}

async function main() {
  const sitemapResponse = await waitForServer();
  const paths = getSitemapPaths(await sitemapResponse.text());
  const failures = [];

  for (const routePath of paths) {
    try {
      const response = await fetchWithTimeout(`${baseUrl}${routePath}`);
      if (!response.ok) {
        failures.push(`${routePath} returned ${response.status}`);
      }
    } catch (error) {
      failures.push(`${routePath} failed: ${String(error)}`);
    }
  }

  if (failures.length) {
    throw new Error(`Route smoke failed:\n${failures.join("\n")}`);
  }

  console.log(`Route smoke passed: ${paths.length} sitemap URLs returned 200.`);
}

try {
  await main();
} finally {
  server.kill("SIGTERM");
}
