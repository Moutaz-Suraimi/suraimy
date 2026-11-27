const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function optimizeFile(filePath, maxWidth = 1400, quality = 80) {
  if (!fs.existsSync(filePath)) return;
  const stat = fs.statSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const originalSize = (stat.size / 1024 / 1024).toFixed(2);

  const tmpPath = filePath + '.tmp';

  try {
    const image = sharp(filePath);
    const metadata = await image.metadata();

    let pipeline = sharp(filePath);
    if (metadata.width && metadata.width > maxWidth) {
      pipeline = pipeline.resize({ width: maxWidth, withoutEnlargement: true });
    }

    if (ext === '.webp') {
      await pipeline.webp({ quality, effort: 5 }).toFile(tmpPath);
    } else if (ext === '.png') {
      await pipeline.png({ compressionLevel: 9, quality }).toFile(tmpPath);
    } else if (ext === '.jpg' || ext === '.jpeg') {
      await pipeline.jpeg({ quality, mozjpeg: true }).toFile(tmpPath);
    }

    const newStat = fs.statSync(tmpPath);
    const newSize = (newStat.size / 1024 / 1024).toFixed(2);

    if (newStat.size < stat.size) {
      fs.copyFileSync(tmpPath, filePath);
      console.log(`Optimized ${path.basename(filePath)}: ${originalSize}MB -> ${newSize}MB`);
    } else {
      console.log(`Skipped ${path.basename(filePath)} (already optimal)`);
    }
  } catch (err) {
    console.error(`Error optimizing ${filePath}:`, err.message);
  } finally {
    if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
  }
}

async function run() {
  const images = [
    path.join(__dirname, '../src/img/alislah.webp'),
    path.join(__dirname, '../src/img/sluisweb.webp'),
    path.join(__dirname, '../src/img/Screenshot 2026-03-16 040406.png'),
    path.join(__dirname, '../src/img/Screenshot 2026-03-16 035203.png'),
    path.join(__dirname, '../src/img/Screenshot 2026-03-16 043621.png'),
    path.join(__dirname, '../src/img/Screenshot 2026-03-16 042223.png'),
    path.join(__dirname, '../public/moutaz-al-suraimi.jpg'),
  ];

  for (const img of images) {
    await optimizeFile(img);
  }
}

run();
