const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const root = path.resolve(__dirname, "..");
const logPath = path.join(root, "dev-server-current.log");
const pidPath = path.join(root, ".dev-server.pid");
const serverPath = path.join(root, "scripts", "static-server.cjs");

const log = fs.openSync(logPath, "a");
const child = spawn(process.execPath, [serverPath], {
  cwd: root,
  detached: true,
  stdio: ["ignore", log, log],
  windowsHide: true
});

fs.writeFileSync(pidPath, String(child.pid));
child.unref();

console.log(`Started Ice Interior static preview with PID ${child.pid}`);
console.log(`Log: ${logPath}`);
