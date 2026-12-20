// Usage: node tools/add-recipe-image.mjs <slug> <path-to-original-image>
//
// Turns one original dish photo (16:9, any size) into the three files the site expects in
// public/recipe-images/ and registers the slug in src/lib/recipeImages.ts:
//   <slug>-card.webp  640x360   (recipe cards)
//   <slug>-hero.webp  1200x675  (recipe page)
//   <slug>-icon.webp  256x256   (small round icon, centre crop)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [slug, input] = process.argv.slice(2);

if (!slug || !input || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error("Usage: node tools/add-recipe-image.mjs <slug> <image>   (slug like kuku-sabzi)");
  process.exit(1);
}
if (!fs.existsSync(input)) {
  console.error(`Image not found: ${input}`);
  process.exit(1);
}

const outDir = path.join(root, "public", "recipe-images");
fs.mkdirSync(outDir, { recursive: true });

const meta = await sharp(input).metadata();
const ratio = meta.width / meta.height;
if (Math.abs(ratio - 16 / 9) > 0.03) {
  console.warn(`Warning: source is ${meta.width}x${meta.height} (not 16:9); it will be cropped to fill.`);
}

const base = sharp(input).rotate();
const jobs = [
  ["card", 640, 360, 78],
  ["hero", 1200, 675, 80],
  ["icon", 256, 256, 80],
];
for (const [kind, w, h, quality] of jobs) {
  const file = path.join(outDir, `${slug}-${kind}.webp`);
  await base
    .clone()
    .resize(w, h, { fit: "cover", position: "centre" })
    .webp({ quality, effort: 5 })
    .toFile(file);
  console.log(`${path.relative(root, file)}  ${(fs.statSync(file).size / 1024).toFixed(0)} KB`);
}

// Register the slug (keep the list sorted, one per line).
const tsPath = path.join(root, "src", "lib", "recipeImages.ts");
const src = fs.readFileSync(tsPath, "utf8");
const re = /new Set<string>\(\[([\s\S]*?)\]\)/;
const m = src.match(re);
if (!m) {
  console.error("Could not find the RECIPES_WITH_IMAGES set in src/lib/recipeImages.ts");
  process.exit(1);
}
const slugs = new Set([...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]));
const had = slugs.has(slug);
slugs.add(slug);
const body = [...slugs].sort().map((s) => `  "${s}",`).join("\n");
fs.writeFileSync(tsPath, src.replace(re, `new Set<string>([\n${body}\n])`));
console.log(had ? `${slug}: already registered` : `${slug}: registered in recipeImages.ts`);
