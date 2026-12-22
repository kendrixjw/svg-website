/**
 * Zero-dependency visual QA harness. Development only — never shipped.
 *
 * Drives the installed Chrome over the DevTools Protocol using Node's built-in
 * WebSocket, so the site keeps its no-node_modules property. For each viewport
 * it captures a full-page PNG, records the full document height, and collects
 * any console errors or failed requests.
 *
 *   node scripts/capture.mjs <origin> [outDir] [--reduced-motion]
 *
 * Writes PNGs plus a report.json into outDir (default: review/capture).
 */

import { spawn } from "node:child_process";
import { mkdir, writeFile, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const ORIGIN = (process.argv[2] || "http://localhost:8899").replace(/\/$/, "");
const OUT = path.resolve(process.argv[3] && !process.argv[3].startsWith("--") ? process.argv[3] : "review/capture");
const REDUCED = process.argv.includes("--reduced-motion");

const VIEWPORTS = [
  { name: "1920x1080", width: 1920, height: 1080, dsf: 1, mobile: false },
  { name: "1440x900", width: 1440, height: 900, dsf: 1, mobile: false },
  { name: "1024x768", width: 1024, height: 768, dsf: 1, mobile: false },
  { name: "768x1024", width: 768, height: 1024, dsf: 2, mobile: true },
  { name: "390x844", width: 390, height: 844, dsf: 3, mobile: true },
  { name: "360x800", width: 360, height: 800, dsf: 3, mobile: true },
];

const PAGES = [
  { slug: "home", url: "/" },
  { slug: "services", url: "/services.html" },
  { slug: "work", url: "/work.html" },
  { slug: "ventures", url: "/ventures/" },
  { slug: "about", url: "/about.html" },
  { slug: "contact", url: "/contact.html" },
  { slug: "businessos", url: "/ventures/businessos.html" },
];

const CHROME = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].find((p) => existsSync(p));
if (!CHROME) throw new Error("No Chrome or Edge found.");

const PORT = 9333;
const profile = path.join(os.tmpdir(), "svg-capture-profile-" + process.pid);

const chrome = spawn(CHROME, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--no-first-run",
  "--no-default-browser-check",
  "--disable-extensions",
  "--force-color-profile=srgb",
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profile}`,
  ...(REDUCED ? ["--force-prefers-reduced-motion"] : []),
  "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function endpoint() {
  for (let i = 0; i < 100; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (r.ok) return (await r.json()).webSocketDebuggerUrl;
    } catch { /* not listening yet */ }
    await sleep(150);
  }
  throw new Error("Chrome did not expose a DevTools endpoint.");
}

/** Minimal CDP client over the built-in WebSocket. */
function connect(url) {
  const ws = new WebSocket(url);
  const pending = new Map();
  const listeners = [];
  let id = 0;
  ws.addEventListener("message", (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
    } else if (msg.method) {
      listeners.forEach((fn) => fn(msg));
    }
  });
  const ready = new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve);
    ws.addEventListener("error", () => reject(new Error("CDP socket failed")));
  });
  return {
    ready,
    on: (fn) => listeners.push(fn),
    send(method, params = {}, sessionId) {
      return new Promise((resolve, reject) => {
        const msgId = ++id;
        pending.set(msgId, { resolve, reject });
        ws.send(JSON.stringify({ id: msgId, method, params, ...(sessionId ? { sessionId } : {}) }));
      });
    },
    close: () => ws.close(),
  };
}

const browser = connect(await endpoint());
await browser.ready;

const { targetId } = await browser.send("Target.createTarget", { url: "about:blank" });
const { sessionId } = await browser.send("Target.attachToTarget", { targetId, flatten: true });
const send = (method, params) => browser.send(method, params, sessionId);

await send("Page.enable");
await send("Runtime.enable");
await send("Log.enable");
await send("Network.enable");

let problems = [];
browser.on((msg) => {
  if (msg.sessionId !== sessionId) return;
  if (msg.method === "Log.entryAdded" && msg.params.entry.level === "error") {
    problems.push({ kind: "console", text: msg.params.entry.text, url: msg.params.entry.url });
  }
  if (msg.method === "Network.loadingFailed" && !msg.params.canceled) {
    problems.push({ kind: "request", text: msg.params.errorText, url: msg.params.requestId });
  }
});

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

const report = [];

for (const vp of VIEWPORTS) {
  for (const page of PAGES) {
    // Only the homepage needs every viewport; inner pages get the key three.
    if (page.slug !== "home" && !["1440x900", "768x1024", "390x844"].includes(vp.name)) continue;

    await send("Emulation.setDeviceMetricsOverride", {
      width: vp.width, height: vp.height, deviceScaleFactor: vp.dsf, mobile: vp.mobile,
    });

    problems = [];
    await send("Page.navigate", { url: ORIGIN + page.url });
    await sleep(900); // fonts and first paint

    // Scroll the whole page so IntersectionObserver fires every scroll-reveal
    // and every counter, then return to the top before capturing.
    await send("Runtime.evaluate", {
      awaitPromise: true,
      expression: `(async () => {
        const step = innerHeight * 0.8;
        for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
          scrollTo(0, y);
          await new Promise(r => setTimeout(r, 120));
        }
        scrollTo(0, 0);
        await new Promise(r => setTimeout(r, 700));
      })()`,
    });

    const metrics = await send("Runtime.evaluate", {
      returnByValue: true,
      expression: `(() => {
        const d = document.documentElement;
        const footer = document.querySelector('footer');
        return {
          scrollHeight: d.scrollHeight,
          viewports: +(d.scrollHeight / ${vp.height}).toFixed(2),
          heightWithoutFooter: footer ? Math.round(footer.getBoundingClientRect().top + d.scrollTop) : d.scrollHeight,
          horizontalOverflow: d.scrollWidth > d.clientWidth + 1,
          scrollWidth: d.scrollWidth,
          clientWidth: d.clientWidth,
          title: document.title,
          h1: document.querySelectorAll('h1').length,
          ventureNamesOnPage: ['Lumira','Vocasa','Devotion After Victory','Family Reunion','Lottery Pattern Engine','Accountability Workout','BusinessOS']
            .filter(n => document.body.innerText.includes(n)),
        };
      })()`,
    });

    const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
    const file = `${page.slug}-${vp.name}${REDUCED ? "-reduced" : ""}.png`;
    await writeFile(path.join(OUT, file), Buffer.from(data, "base64"));

    report.push({ page: page.slug, viewport: vp.name, file, ...metrics.result.value, problems: [...problems] });
    console.log(
      `${page.slug.padEnd(11)} ${vp.name.padEnd(10)} ${String(metrics.result.value.scrollHeight).padStart(6)}px` +
      ` (${metrics.result.value.viewports} vh)` +
      (metrics.result.value.horizontalOverflow ? "  ⚠ H-OVERFLOW" : "") +
      (problems.length ? `  ⚠ ${problems.length} error(s)` : "")
    );
  }
}

await writeFile(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));
console.log(`\n${report.length} captures → ${OUT}`);

browser.close();
chrome.kill();
await rm(profile, { recursive: true, force: true }).catch(() => {});
