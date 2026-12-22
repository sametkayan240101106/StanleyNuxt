import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
const kids = [];
function start(name) {
  const proc = spawn(
    process.execPath,
    [process.env.npm_execpath, "run", name],
    { stdio: "inherit", windowsHide: true },
  );
  kids.push(proc);
  return proc;
}
const ok = async (url) => {
  try {
    return (
      (await fetch(url, { signal: AbortSignal.timeout(1200) })).status < 500
    );
  } catch {
    return false;
  }
};
const catalog = "http://127.0.0.1:3001/home",
  auth = "http://127.0.0.1:9099/",
  db = "http://127.0.0.1:8080/";
if (!(await ok(catalog))) start("api");
if (!(await ok(auth)) || !(await ok(db))) start("emulators");
for (let n = 0; n < 600; n++) {
  if ((await Promise.all([catalog, auth, db].map(ok))).every(Boolean)) break;
  if (n === 599)
    throw Error("Check Java 21+, network access and local emulator ports");
  await sleep(1000);
}
const seed = start("seed");
seed.once("exit", (code) => {
  if (code === 0) start("dev");
  else console.error("Demo seeding failed. Check local ports.");
});
process.on("SIGINT", () => {
  for (const child of kids) child.kill();
  process.exit();
});
