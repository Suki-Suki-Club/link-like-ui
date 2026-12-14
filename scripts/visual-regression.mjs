// Visual regression safety net for the playground catalog.
//
// Captures every catalog page (parsed from playground/src/catalog/registry.ts,
// so new pages are picked up automatically) in headless Chrome and compares
// the bytes against committed baselines in playground/visual-baseline/.
//
//   node scripts/visual-regression.mjs check    # compare, exit 1 on diff
//   node scripts/visual-regression.mjs update   # (re)write baselines
//   node scripts/visual-regression.mjs check --only badge
//
// No extra dependencies: the dev server is the repo's own Vite, and Chrome is
// driven over the DevTools Protocol with Node's built-in WebSocket. Point
// CHROME_PATH (or VISUAL_CHROME_PATH) at a Chrome/Chromium binary if it is
// not in a standard location. Date and CSS animations are frozen so repeated
// runs on the same machine are byte-stable; baselines are therefore a
// same-machine safety net, not a cross-platform pixel contract. On a diff,
// the fresh capture is written to cc-docs/screenshots/visual-diff/ for
// eyeballing next to the baseline before deciding to `update`.
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import {
	existsSync,
	mkdirSync,
	mkdtempSync,
	readdirSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const mode = process.argv[2] ?? "check";
if (mode !== "check" && mode !== "update") {
	console.error(`usage: visual-regression.mjs <check|update> [--only <slug>]`);
	process.exit(2);
}
const onlyIndex = process.argv.indexOf("--only");
const only = onlyIndex >= 0 ? process.argv[onlyIndex + 1] : null;

const PORT = 5210;
const BASELINE_DIR = "playground/visual-baseline";
const DIFF_DIR = "cc-docs/screenshots/visual-diff";
const VIEWPORT = { width: 1100, height: 900 };
const MAX_HEIGHT = 6000;

// Catalog entries: slug/path pairs in declaration order.
const registry = readFileSync("playground/src/catalog/registry.ts", "utf8");
const entries = [
	...registry.matchAll(/slug: "([^"]+)",\s*\n\s*path: "([^"]+)"/g),
]
	.map((m) => ({ slug: m[1], path: m[2] }))
	.filter((e) => !only || e.slug.includes(only));
if (entries.length === 0) {
	console.error("no catalog entries matched");
	process.exit(2);
}

function findChrome() {
	const candidates = [
		process.env.VISUAL_CHROME_PATH,
		process.env.CHROME_PATH,
		"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
		"/Applications/Chromium.app/Contents/MacOS/Chromium",
		"/usr/bin/google-chrome",
		"/usr/bin/google-chrome-stable",
		"/usr/bin/chromium",
		"/usr/bin/chromium-browser",
	].filter(Boolean);
	for (const c of candidates) if (existsSync(c)) return c;
	console.error(
		"Chrome/Chromium not found. Set CHROME_PATH to a Chrome binary and retry.",
	);
	process.exit(2);
}

async function waitFor(url, timeoutMs) {
	const deadline = Date.now() + timeoutMs;
	for (;;) {
		try {
			const r = await fetch(url);
			if (r.ok) return r;
		} catch {}
		if (Date.now() > deadline) throw new Error(`timeout waiting for ${url}`);
		await new Promise((r) => setTimeout(r, 200));
	}
}

// Minimal CDP client over the browser-level WebSocket (flatten sessions).
class Cdp {
	constructor(ws) {
		this.ws = ws;
		this.id = 0;
		this.pending = new Map();
		this.listeners = new Map();
		ws.addEventListener("message", (ev) => {
			const msg = JSON.parse(ev.data);
			if (msg.id && this.pending.has(msg.id)) {
				const { resolve, reject } = this.pending.get(msg.id);
				this.pending.delete(msg.id);
				if (msg.error) reject(new Error(JSON.stringify(msg.error)));
				else resolve(msg.result);
			} else if (msg.method && this.listeners.has(msg.method)) {
				for (const fn of this.listeners.get(msg.method)) fn(msg.params);
			}
		});
	}
	send(method, params = {}, sessionId) {
		const id = ++this.id;
		return new Promise((resolve, reject) => {
			this.pending.set(id, { resolve, reject });
			this.ws.send(JSON.stringify({ id, method, params, sessionId }));
		});
	}
	once(method) {
		return new Promise((resolve) => {
			const fn = (params) => {
				this.listeners.get(method).delete(fn);
				resolve(params);
			};
			if (!this.listeners.has(method)) this.listeners.set(method, new Set());
			this.listeners.get(method).add(fn);
		});
	}
}

const FREEZE_SCRIPT = `
	const FIXED = new Date("2026-01-15T10:24:00+09:00").getTime();
	const RealDate = Date;
	class FrozenDate extends RealDate {
		constructor(...args) { super(...(args.length ? args : [FIXED])); }
		static now() { return FIXED; }
	}
	globalThis.Date = FrozenDate;
	const style = document.createElement("style");
	style.textContent = "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}";
	document.addEventListener("DOMContentLoaded", () => document.head.append(style));
`;

async function main() {
	const vite = spawn(
		process.execPath,
		[
			"node_modules/vite/bin/vite.js",
			"--port",
			String(PORT),
			"--strictPort",
			"--host",
			"localhost",
		],
		{ stdio: "ignore" },
	);
	const profile = mkdtempSync(join(tmpdir(), "ll-visual-chrome-"));
	const chrome = spawn(
		findChrome(),
		[
			"--headless=new",
			"--no-sandbox",
			"--disable-dev-shm-usage",
			"--disable-gpu",
			"--hide-scrollbars",
			"--force-device-scale-factor=1",
			"--remote-debugging-port=0",
			`--user-data-dir=${profile}`,
			"about:blank",
		],
		{ stdio: "ignore" },
	);
	try {
		await waitFor(`http://localhost:${PORT}/`, 30_000);
		// Chrome writes the chosen debugging port into the profile dir.
		let debugPort = null;
		for (let i = 0; i < 100 && !debugPort; i++) {
			const portFile = join(profile, "DevToolsActivePort");
			if (existsSync(portFile)) {
				debugPort = readFileSync(portFile, "utf8").split("\n")[0].trim();
			} else {
				await new Promise((r) => setTimeout(r, 200));
			}
		}
		if (!debugPort) throw new Error("Chrome DevTools port never appeared");
		const version = await (
			await waitFor(`http://127.0.0.1:${debugPort}/json/version`, 10_000)
		).json();
		const ws = new WebSocket(version.webSocketDebuggerUrl);
		await new Promise((resolve, reject) => {
			ws.addEventListener("open", resolve, { once: true });
			ws.addEventListener("error", reject, { once: true });
		});
		const cdp = new Cdp(ws);
		const { targetId } = await cdp.send("Target.createTarget", {
			url: "about:blank",
		});
		const { sessionId } = await cdp.send("Target.attachToTarget", {
			targetId,
			flatten: true,
		});
		const send = (method, params) => cdp.send(method, params, sessionId);
		await send("Page.enable");
		await send("Emulation.setDeviceMetricsOverride", {
			...VIEWPORT,
			deviceScaleFactor: 1,
			mobile: false,
		});
		await send("Emulation.setTimezoneOverride", { timezoneId: "Asia/Tokyo" });
		await send("Page.addScriptToEvaluateOnNewDocument", {
			source: FREEZE_SCRIPT,
		});

		mkdirSync(BASELINE_DIR, { recursive: true });
		const changed = [];
		for (const entry of entries) {
			const loaded = cdp.once("Page.loadEventFired");
			await send("Page.navigate", {
				url: `http://localhost:${PORT}${entry.path}`,
			});
			await loaded;
			await send("Runtime.evaluate", {
				expression:
					"document.fonts.ready.then(() => new Promise(r => setTimeout(r, 400)))",
				awaitPromise: true,
			});
			const metrics = await send("Page.getLayoutMetrics");
			const size = metrics.cssContentSize ?? metrics.contentSize;
			const height = Math.min(Math.ceil(size.height), MAX_HEIGHT);
			const { data } = await send("Page.captureScreenshot", {
				format: "jpeg",
				quality: 82,
				captureBeyondViewport: true,
				clip: { x: 0, y: 0, width: VIEWPORT.width, height, scale: 1 },
			});
			const shot = Buffer.from(data, "base64");
			const file = join(BASELINE_DIR, `${entry.slug}.jpg`);
			if (mode === "update") {
				writeFileSync(file, shot);
				console.log(`baseline ${entry.slug} (${shot.length} bytes)`);
			} else {
				const hash = (b) => createHash("sha256").update(b).digest("hex");
				if (!existsSync(file)) {
					changed.push(`${entry.slug} (no baseline)`);
				} else if (hash(readFileSync(file)) !== hash(shot)) {
					changed.push(entry.slug);
					mkdirSync(DIFF_DIR, { recursive: true });
					writeFileSync(join(DIFF_DIR, `${entry.slug}.jpg`), shot);
				} else {
					console.log(`ok ${entry.slug}`);
				}
			}
		}
		if (mode === "update" && !only) {
			const keep = new Set(entries.map((e) => `${e.slug}.jpg`));
			for (const f of readdirSync(BASELINE_DIR)) {
				if (f.endsWith(".jpg") && !keep.has(f)) {
					rmSync(join(BASELINE_DIR, f));
					console.log(`removed stale baseline ${f}`);
				}
			}
		}
		ws.close();
		if (changed.length > 0) {
			console.error(
				`\nvisual diff in ${changed.length} page(s): ${changed.join(", ")}`,
			);
			console.error(
				`fresh captures in ${DIFF_DIR}/ — eyeball against ${BASELINE_DIR}/, then run visual:update if intended.`,
			);
			process.exitCode = 1;
		} else if (mode === "check") {
			console.log(`\nall ${entries.length} catalog page(s) match baselines`);
		}
	} finally {
		chrome.kill();
		vite.kill();
		rmSync(profile, { recursive: true, force: true });
	}
}

await main();
