import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const OG_DIR = path.join(PUBLIC_DIR, 'og');
const MANIFEST_PATH = path.join(ROOT, 'src', 'data', 'ogImageDims.json');

function walkWebp(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (full === OG_DIR) continue;
      walkWebp(full, list);
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.webp')) {
      list.push(full);
    }
  }
  return list;
}

async function main() {
  const files = walkWebp(PUBLIC_DIR);
  const existingDims = fs.existsSync(MANIFEST_PATH)
    ? JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'))
    : {};
  const dims = {};
  let generated = 0;
  let skipped = 0;
  let totalBytes = 0;

  const CONCURRENCY = 12;
  let index = 0;

  async function worker() {
    while (index < files.length) {
      const i = index++;
      const srcPath = files[i];
      const rel = path.relative(PUBLIC_DIR, srcPath).replace(/\\/g, '/');
      const webPath = `/${rel}`;
      const jpgRel = rel.replace(/\.webp$/i, '.jpg');
      const outPath = path.join(OG_DIR, jpgRel);

      const srcStat = fs.statSync(srcPath);
      const hasOut = fs.existsSync(outPath);
      if (hasOut && fs.statSync(outPath).mtimeMs >= srcStat.mtimeMs) {
        dims[webPath] = existingDims[webPath] ?? [800, 800];
        totalBytes += fs.statSync(outPath).size;
        skipped++;
        continue;
      }

      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      const info = await sharp(srcPath)
        .flatten({ background: '#ffffff' })
        .resize(800, 800, { fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 80, progressive: false })
        .toFile(outPath);

      dims[webPath] = [info.width, info.height];
      totalBytes += info.size;
      generated++;
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  const nonDefaultDims = {};
  for (const [k, v] of Object.entries(dims).sort(([a], [b]) => a.localeCompare(b))) {
    if (v[0] !== 800 || v[1] !== 800) {
      nonDefaultDims[k] = v;
    }
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(nonDefaultDims) + '\n', 'utf8');
  console.log(
    `OG JPEG generation complete: ${files.length} total (${generated} generated, ${skipped} cached), ${(totalBytes / 1024 / 1024).toFixed(2)} MB, ${Object.keys(nonDefaultDims).length} non-800x800 overrides.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
