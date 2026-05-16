import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const sourceDir = './Dani';
const targetDir = './public/gallery';

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// Select 6 files to process
const files = [
  'IMG_4591-1.jpg',
  'IMG_4597-2.jpg',
  'IMG_4622-4.jpg',
  'IMG_4640-5.jpg',
  'IMG_4659-6.jpg',
  'IMG_4661-7.jpg'
];

async function optimize() {
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const srcPath = path.join(sourceDir, file);
    const destPath = path.join(targetDir, `photo-${i + 1}.webp`);

    console.log(`Processing ${file}...`);
    try {
      await sharp(srcPath)
        .resize({ width: 600, height: 600, fit: 'cover' }) // Crop to square for the grid
        .webp({ quality: 75 })
        .toFile(destPath);
      console.log(`Saved ${destPath}`);
    } catch (err) {
      console.error(`Error processing ${file}:`, err);
    }
  }
}

optimize();
