type Entry = { image: HTMLImageElement; ready: boolean; settled: Promise<void> };
const entries = new Map<string, Entry>();

/**
 * Downloads and decodes a picture ahead of time, once, so it can appear without a blank moment.
 * `settled` also resolves when the picture fails, so nothing waits forever.
 */
export function preload(src: string, urgent = false): Entry {
  let entry = entries.get(src);
  if (!entry) {
    const image = new Image();
    image.fetchPriority = urgent ? "high" : "low";
    image.src = src;
    const made: Entry = { image, ready: false, settled: Promise.resolve() };
    made.settled = image.decode().then(
      () => void (made.ready = true),
      () => void entries.delete(src), // failed: try again next time
    );
    entries.set(src, (entry = made));
  } else if (urgent && !entry.ready) entry.image.fetchPriority = "high";
  return entry;
}
