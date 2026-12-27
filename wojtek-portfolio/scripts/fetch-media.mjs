// Copies every image and video used on the site from the Webflow CDN to public/media.
// Usage: npm run media   (safe to run again: finished files are skipped)
import { mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const SITE_ID = "68362148d5fbfacb602441dc";
const CDN = "https://cdn.prod.website-files.com";
const OUT = "public/media";
const LIST = "src/content/local-media.json";
const dryRun = process.argv.includes("--list");

const enc = (s) => encodeURIComponent(s).replace(/[()]/g, (c) => (c === "(" ? "%28" : "%29"));
const safeName = (n) => n.replace(/[^A-Za-z0-9._-]+/g, "_");

async function sources(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((e) => (e.isDirectory() ? sources(path.join(dir, e.name)) : /\.tsx?$/.test(e.name) ? [path.join(dir, e.name)] : [])),
  );
  return nested.flat();
}

const files = new Map();
for (const file of await sources("src")) {
  const code = await readFile(file, "utf8");
  for (const [, fn, name] of code.matchAll(/\b(img|vid|talkVid)\(\s*"([^"]+)"/g)) {
    if (fn === "img") files.set(name, `${CDN}/${SITE_ID}/${enc(name)}`);
    else {
      const suffixes =
        fn === "vid"
          ? ["-poster-00001.jpg", "-transcode.mp4", "-transcode.webm"]
          : ["_poster.0000000.jpg", "_mp4.mp4", "_webm.webm"];
      for (const s of suffixes) files.set(name + s, `${CDN}/${SITE_ID}%2F${enc(name + s)}`);
    }
  }
}

if (dryRun) {
  console.log(JSON.stringify([...files.values()]));
  process.exit(0);
}

await mkdir(OUT, { recursive: true });
const done = [];
const failed = [];
const queue = [...files];
let bytes = 0;

async function worker() {
  for (let job; (job = queue.shift()); ) {
    const [name, url] = job;
    const target = path.join(OUT, safeName(name));
    try {
      const existing = await stat(target).catch(() => null);
      if (!existing?.size) {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        await writeFile(target, Buffer.from(await res.arrayBuffer()));
      }
      bytes += (await stat(target)).size;
      done.push(name);
      process.stdout.write(`\r${done.length}/${files.size} files`);
    } catch (err) {
      failed.push(`${name}: ${err.message}`);
    }
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
await writeFile(LIST, JSON.stringify(done.sort(), null, 2) + "\n");

console.log(`\nSaved ${done.length} files (${(bytes / 1e6).toFixed(1)} MB) to ${OUT}`);
if (failed.length) {
  console.log(`These still load from Webflow:\n  ${failed.join("\n  ")}`);
  process.exitCode = 1;
}
