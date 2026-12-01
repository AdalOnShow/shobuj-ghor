// Resizes and compresses original photos into small WebP files for the site.
//
//   photos/team/<roll>.(jpg|jpeg|png|webp|heic)  ->  public/team/<roll>.webp   (480px square)
//   photos/build/<name>.(jpg|jpeg|png|webp|heic) ->  public/build/<name>.webp  (1280px wide)
//
// Usage: npm run photos
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const IMAGE_EXT = /\.(jpe?g|png|webp|heic|heif)$/i;

const jobs = [
  {
    from: "photos/team",
    to: "public/team",
    // Square crop focused on the face area (top-centre) for member cards.
    transform: (img) =>
      img.resize(480, 480, { fit: "cover", position: "attention" }),
  },
  {
    from: "photos/build",
    to: "public/build",
    transform: (img) => img.resize({ width: 1280, withoutEnlargement: true }),
  },
];

let count = 0;
for (const job of jobs) {
  const srcDir = path.join(root, job.from);
  const outDir = path.join(root, job.to);
  let files;
  try {
    files = (await readdir(srcDir)).filter((f) => IMAGE_EXT.test(f));
  } catch {
    continue; // folder doesn't exist yet
  }
  await mkdir(outDir, { recursive: true });
  for (const file of files) {
    const base = path.parse(file).name;
    const out = path.join(outDir, `${base}.webp`);
    await job
      .transform(sharp(path.join(srcDir, file)).rotate()) // respect phone EXIF rotation
      .webp({ quality: 78 })
      .toFile(out);
    console.log(`${job.from}/${file} -> ${path.relative(root, out)}`);
    count++;
  }
}
console.log(count ? `Done: ${count} photo(s).` : "No photos found in photos/team or photos/build.");
