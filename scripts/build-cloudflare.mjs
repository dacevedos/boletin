import { spawn } from "node:child_process";
import { checkWorkerOutput, sanitizeWorkerOutput } from "./cloudflare-artifacts.mjs";
import { prepareWorkerAssets } from "./prepare-worker-assets.mjs";

const child = spawn(process.execPath, ["node_modules/@opennextjs/cloudflare/dist/cli/index.js", "build"], { stdio: "inherit" });
const code = await new Promise((done, reject) => { child.once("error", reject); child.once("exit", done); });
if (code !== 0) process.exit(code ?? 1);
await sanitizeWorkerOutput();
await prepareWorkerAssets();
await checkWorkerOutput();
