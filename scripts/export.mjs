import { cpSync, mkdirSync, rmSync, existsSync } from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
const root = process.cwd();
const stage = path.join(root, ".static-project");
mkdirSync(stage, { recursive: true });
for (const name of [
  "src",
  "public",
  "package.json",
  "tsconfig.json",
  "next.config.mjs",
  "postcss.config.mjs",
]) {
  const target = path.join(stage, name);
  rmSync(target, { recursive: true, force: true });
  cpSync(name, target, {
    recursive: true,
    filter: (source) =>
      path.resolve(source) !== path.join(root, "src", "app", "api"),
  });
}
const result = spawnSync(
  process.execPath,
  [path.join(root, "node_modules/next/dist/bin/next"), "build", "--webpack"],
  {
    cwd: stage,
    stdio: "inherit",
    env: { ...process.env, STATIC_EXPORT: "1", NEXT_PUBLIC_STATIC_EXPORT: "1" },
  },
);
if (result.status !== 0) process.exit(result.status ?? 1);
const out = path.join(root, "out");
if (existsSync(out)) rmSync(out, { recursive: true, force: true });
cpSync(path.join(stage, "out"), out, { recursive: true });
