import { copyFile, cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const marker = "/* StudyJatra Sites Node built-in bridge */";
const handlerPath = resolve(
  ".open-next/server-functions/default/handler.mjs",
);
const requirePattern = /(?<![\w$])require\((['"])([^'"]+)\1\)/g;

let source = await readFile(handlerPath, "utf8");

if (source.includes(marker)) {
  const originalStart = source.indexOf(
    'import {setInterval, clearInterval, setTimeout, clearTimeout} from "node:timers"',
  );

  if (originalStart === -1) {
    throw new Error(`Could not locate the original handler in ${handlerPath}.`);
  }

  source = source.slice(originalStart);
}

const requestedModules = [...source.matchAll(requirePattern)].map(
  (match) => match[2],
);

if (requestedModules.length === 0) {
  throw new Error(`No static Node requires found in ${handlerPath}.`);
}

const canonicalModules = [...new Set(requestedModules.map(toNodeSpecifier))].sort();
const imports = canonicalModules.map(
  (specifier, index) => `import __sitesNode${index} from ${JSON.stringify(specifier)};`,
);
const bindings = canonicalModules.map(
  (specifier, index) => [specifier, `__sitesNode${index}`],
);
const aliases = [...new Set(requestedModules)]
  .sort()
  .map((specifier) => [
    specifier,
    bindings.find(([canonical]) => canonical === toNodeSpecifier(specifier))[1],
  ]);
const entries = [...bindings, ...aliases]
  .map(([specifier, binding]) => `  [${JSON.stringify(specifier)}, ${binding}],`)
  .join("\n");

const bridge = `${marker}
${imports.join("\n")}
const __sitesNodeModules = new Map([
${entries}
]);
function require(specifier) {
  const nodeModule = __sitesNodeModules.get(specifier);
  if (!nodeModule) {
    throw new Error(\`Unsupported runtime require: \${specifier}\`);
  }
  return nodeModule;
}
`;

await writeFile(handlerPath, `${bridge}\n${source}`, "utf8");
await prepareDistDirectory();
console.log(
  `Added a Sites runtime bridge for ${canonicalModules.length} Node built-ins.`,
);

function toNodeSpecifier(specifier) {
  return specifier.startsWith("node:") ? specifier : `node:${specifier}`;
}

async function prepareDistDirectory() {
  const distPath = resolve("dist");
  const distOpenNextPath = resolve("dist/.open-next");
  const distOpenAiPath = resolve("dist/.openai");
  const distServerPath = resolve("dist/server");

  await rm(distPath, { recursive: true, force: true });
  await mkdir(distOpenAiPath, { recursive: true });
  await mkdir(distServerPath, { recursive: true });
  await cp(resolve(".open-next"), distOpenNextPath, { recursive: true });
  await cp(resolve(".open-next/assets"), resolve("dist/client"), {
    recursive: true,
  });
  await writeFile(
    resolve("dist/server/index.js"),
    'export { default } from "../.open-next/worker.js";\n',
    "utf8",
  );
  await copyFile(
    resolve(".openai/hosting.json"),
    resolve("dist/.openai/hosting.json"),
  );
  await copyFile(resolve("wrangler.jsonc"), resolve("dist/wrangler.jsonc"));
}
