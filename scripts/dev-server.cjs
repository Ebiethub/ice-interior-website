const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const root = path.resolve(__dirname, "..");
const logPath = path.join(root, "dev-server-current.log");
const pidPath = path.join(root, ".dev-server.pid");
const nextCli = require.resolve("next/dist/bin/next");
const mode = process.argv[2] === "start" ? "start" : "dev";

const log = fs.openSync(logPath, "a");
const child = spawn(process.execPath, [nextCli, mode], {
  cwd: root,
  detached: true,
  stdio: ["ignore", log, log],
  windowsHide: true
});

fs.writeFileSync(pidPath, String(child.pid));
child.unref();

console.log(`Started Ice Interior ${mode} server with PID ${child.pid}`);
console.log(`Log: ${logPath}`);
