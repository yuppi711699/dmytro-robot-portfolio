// Regenerates content/media.ts from the files in public/projects/<folder>/.
// Runs automatically before `npm run dev` and `npm run build`; run it by hand with `npm run media`.
//
// Photos: any .jpg / .jpeg / .png / .webp in the folder except video posters, sorted by name
//         (01, 02, … then any non-numbered names). A project's `cover` in content/projects.ts
//         is an index into this sorted list.
// Videos: <folder>-video-NN.mp4, each with a <folder>-video-NN-poster.jpg next to it.
// No dependencies: image sizes are read from the file headers (JPEG EXIF rotation included).

import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const projectsDir = path.join(root, "public", "projects");
const outFile = path.join(root, "content", "media.ts");
const PHOTO = /\.(jpe?g|png|webp)$/i;
const byName = (a, b) => a.localeCompare(b, "en", { numeric: true });

function exifOrientation(buf, tiff) {
  const le = buf.toString("ascii", tiff, tiff + 2) === "II";
  const u16 = (o) => (le ? buf.readUInt16LE(o) : buf.readUInt16BE(o));
  const u32 = (o) => (le ? buf.readUInt32LE(o) : buf.readUInt32BE(o));
  const ifd = tiff + u32(tiff + 4);
  const count = u16(ifd);
  for (let k = 0; k < count; k++) {
    const entry = ifd + 2 + k * 12;
    if (u16(entry) === 0x0112) return u16(entry + 8);
  }
  return 1;
}

function jpegSize(buf) {
  let orientation = 1;
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) {
      i++;
      continue;
    }
    const marker = buf[i + 1];
    if (marker === 0xff) {
      i++;
      continue;
    }
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      i += 2;
      continue;
    }
    const len = buf.readUInt16BE(i + 2);
    if (marker === 0xe1 && buf.toString("ascii", i + 4, i + 8) === "Exif") orientation = exifOrientation(buf, i + 10);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      const h = buf.readUInt16BE(i + 5);
      const w = buf.readUInt16BE(i + 7);
      // EXIF orientations 5–8 are rotated 90°: browsers show them with width and height swapped.
      return orientation >= 5 ? { w: h, h: w } : { w, h };
    }
    i += 2 + len;
  }
  throw new Error("no JPEG size marker");
}

function webpSize(buf) {
  const chunk = buf.toString("ascii", 12, 16);
  if (chunk === "VP8X") return { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3) };
  if (chunk === "VP8 ") return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
  if (chunk === "VP8L") {
    const bits = buf.readUInt32LE(21);
    return { w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 };
  }
  throw new Error("unknown WebP format");
}

function imageSize(file) {
  const buf = fs.readFileSync(file);
  if (buf[0] === 0xff && buf[1] === 0xd8) return jpegSize(buf);
  if (buf.toString("ascii", 1, 4) === "PNG") return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") return webpSize(buf);
  throw new Error("not a JPEG, PNG or WebP file");
}

const warnings = [];
const media = {};

for (const folder of fs.readdirSync(projectsDir).sort(byName)) {
  const dir = path.join(projectsDir, folder);
  if (!fs.statSync(dir).isDirectory()) continue;
  const files = fs.readdirSync(dir).filter((f) => !f.startsWith(".")).sort(byName);
  const photos = [];
  const videos = [];

  for (const f of files) {
    const src = `/projects/${folder}/${f}`;
    if (PHOTO.test(f) && !/-poster\.[a-z]+$/i.test(f)) {
      try {
        photos.push({ src, ...imageSize(path.join(dir, f)) });
      } catch (e) {
        warnings.push(`${src}: skipped (${e.message})`);
      }
    } else if (/\.mp4$/i.test(f)) {
      const posterName = f.replace(/\.mp4$/i, "-poster.jpg");
      if (!files.includes(posterName)) {
        warnings.push(`${src}: skipped (no ${posterName} next to it)`);
        continue;
      }
      videos.push({ src, poster: `/projects/${folder}/${posterName}`, ...imageSize(path.join(dir, posterName)) });
    }
  }
  media[folder] = { photos, videos };
}

// Check that every project's media folder exists and its cover index points at a photo.
const projectsSrc = fs.readFileSync(path.join(root, "content", "projects.ts"), "utf8");
for (const block of projectsSrc.split(/\n  \{\n/).slice(1)) {
  const folder = block.match(/\bmedia: "([^"]+)"/)?.[1];
  if (!folder) continue;
  const cover = Number(block.match(/\bcover: (\d+)/)?.[1] ?? 0);
  if (!media[folder]) warnings.push(`content/projects.ts: media folder "${folder}" not found in public/projects`);
  else if (cover >= media[folder].photos.length) warnings.push(`content/projects.ts: "${folder}" cover ${cover} is past its ${media[folder].photos.length} photo(s)`);
}

const out = `// Generated from public/projects by scripts/generate-media.mjs — image sizes for next/image.
// Don't edit by hand: it is rewritten before every \`npm run dev\` and \`npm run build\` (or run \`npm run media\`).
export type Photo = { src: string; w: number; h: number };
export type Video = { src: string; poster: string; w: number; h: number };

export const media: Record<string, { photos: Photo[]; videos: Video[] }> = ${JSON.stringify(media, null, 2)};
`;

const before = fs.existsSync(outFile) ? fs.readFileSync(outFile, "utf8") : "";
if (before !== out) fs.writeFileSync(outFile, out);

const counts = Object.values(media).reduce((a, m) => [a[0] + m.photos.length, a[1] + m.videos.length], [0, 0]);
console.log(`media: ${counts[0]} photos, ${counts[1]} videos in ${Object.keys(media).length} folders${before === out ? " (unchanged)" : " → content/media.ts updated"}`);
for (const w of warnings) console.warn(`media warning: ${w}`);
