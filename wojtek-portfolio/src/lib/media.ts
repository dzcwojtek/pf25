import local from "@/content/local-media.json";

/**
 * Images and videos load from the Webflow CDN until you run `npm run media`.
 * That script copies every file below into public/media and lists it in
 * local-media.json, and the site then serves your own copies.
 */
const SITE_ID = "68362148d5fbfacb602441dc";
const CDN = "https://cdn.prod.website-files.com";
const localFiles = new Set<string>(local);

const safeName = (name: string) => name.replace(/[^A-Za-z0-9._-]+/g, "_");
const enc = (s: string) => encodeURIComponent(s).replace(/[()]/g, (c) => (c === "(" ? "%28" : "%29"));

/** An image asset. */
export function img(name: string): string {
  return localFiles.has(name) ? `/media/${safeName(name)}` : `${CDN}/${SITE_ID}/${enc(name)}`;
}

function videoFile(name: string): string {
  return localFiles.has(name) ? `/media/${safeName(name)}` : `${CDN}/${SITE_ID}%2F${enc(name)}`;
}

export type Video = { kind: "video"; poster: string; mp4: string; webm: string };

/** A background video uploaded with Webflow's older naming (cards and case studies). */
export function vid(base: string): Video {
  return {
    kind: "video",
    poster: videoFile(`${base}-poster-00001.jpg`),
    mp4: videoFile(`${base}-transcode.mp4`),
    webm: videoFile(`${base}-transcode.webm`),
  };
}

/** A background video uploaded with Webflow's newer naming (talks page). */
export function talkVid(base: string): Video {
  return {
    kind: "video",
    poster: videoFile(`${base}_poster.0000000.jpg`),
    mp4: videoFile(`${base}_mp4.mp4`),
    webm: videoFile(`${base}_webm.webm`),
  };
}
