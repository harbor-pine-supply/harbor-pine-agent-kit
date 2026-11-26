#!/usr/bin/env node
// Release readiness for the version in package.json, in a few short lines.
// Checks: the full check (scripts/check.mjs), a CHANGELOG entry for this version, and no TODOs in src/
// (all files, recursively). The detail goes to .scratch/release-check.log.
// Exit code 0 when READY, 1 when NOT READY or when a check can't run.

import { spawnSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const results = [], log = [];
/** Run one check; any error becomes a FAIL line instead of a crash. */
const check = (name, fn) => { try { results.push(fn()); } catch (e) { results.push([false, `${name}: could not check (${e.code ?? e.message})`]); log.push(`${name}: ${e.stack ?? e}`); } };

let version = "?";
try { version = JSON.parse(readFileSync(join(root, "package.json"), "utf8")).version; }
catch (e) { results.push([false, `package.json: could not read the version (${e.code ?? e.message})`]); }
check("full check", () => {
  const r = spawnSync(process.execPath, [join(root, "scripts", "check.mjs")], { cwd: root, encoding: "utf8", timeout: 180000 });
  if (r.error) throw r.error;
  log.push(r.stdout);
  return [r.status === 0, (r.stdout || "check: no output").trim().split("\n").pop().replace(/^check: /, "full check: ")];
});
check("CHANGELOG.md", () => {
  const has = new RegExp(`^## ${version.replace(/\./g, "\\.")}\\b`, "m").test(readFileSync(join(root, "CHANGELOG.md"), "utf8"));
  return [has, has ? `CHANGELOG.md has a ${version} entry` : `CHANGELOG.md has no "## ${version}" entry`];
});
check("TODOs", () => {
  const todos = [];
  const walk = (dir) => { for (const n of readdirSync(dir)) { const p = join(dir, n); if (statSync(p).isDirectory()) walk(p); else readFileSync(p, "utf8").split("\n").forEach((l, i) => { if (/\bTODO\b/.test(l)) todos.push(`${p.slice(root.length).replace(/\\/g, "/").replace(/^\//, "")}:${i + 1}`); }); } };
  walk(join(root, "src"));
  return [todos.length === 0, todos.length ? `${todos.length} TODO in src/ (${todos.join(", ")})` : "no TODOs in src/"];
});

const ready = version !== "?" && results.every(([ok]) => ok);
const lines = [`release-check ${version}: ${ready ? "READY" : "NOT READY"}`, ...results.map(([ok, text]) => `  ${ok ? "ok  " : "FAIL"} ${text}`)];
try { mkdirSync(join(root, ".scratch"), { recursive: true }); writeFileSync(join(root, ".scratch", "release-check.log"), [...lines, "", ...log].join("\n") + "\n"); } catch { /* the result still prints */ }
console.log(lines.join("\n"));
process.exit(ready ? 0 : 1);
