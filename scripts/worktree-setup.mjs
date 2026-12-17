// Paseo worktree setup command (see paseo.json): runs after a worktree is created,
// under PowerShell on Windows and bash elsewhere, so the logic lives in Node.
// Installs dependencies when the toolchain exists; until ticket 01 creates
// package.json, a fresh worktree has nothing to install.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const log = (message) => console.log(`[worktree-setup] ${message}`);

if (!existsSync(join(root, "package.json"))) {
  log("no package.json in this worktree yet (ticket 01 creates it) - skipping dependency install");
  process.exit(0);
}

const useCi = existsSync(join(root, "package-lock.json"));
const args = useCi ? ["ci"] : ["install"];
log(`npm ${args.join(" ")}`);

const result = spawnSync("npm", args, {
  cwd: root,
  stdio: "inherit",
  shell: process.platform === "win32",
});

if (result.error) {
  console.error(`[worktree-setup] failed to launch npm: ${result.error.message}`);
  process.exit(1);
}

process.exit(result.status ?? 1);
