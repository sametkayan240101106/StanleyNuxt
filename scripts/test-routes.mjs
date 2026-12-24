import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
const port = "3187";
const server = spawn(process.execPath, [".output/server/index.mjs"], {
  env: { ...process.env, NITRO_HOST: "127.0.0.1", NITRO_PORT: port },
  windowsHide: true,
  stdio: "inherit",
});
try {
  for (let i = 0; i < 100; i++) {
    if (server.exitCode !== null)
      throw Error("Preview failed. Run npm run build and check port " + port);
    try {
      if ((await fetch("http://127.0.0.1:" + port + "/about")).ok) break;
    } catch {}
    if (i === 99) throw Error("Preview timeout");
    await delay(150);
  }
  process.env.TEST_PORT = port;
  process.argv.push("--test");
  await import("./routes.mjs");
} finally {
  server.kill();
}
