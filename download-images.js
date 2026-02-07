import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.join(__dirname, 'src', 'assets');

// Download placeholder images from a service
const imageUrls = {
  'hero-wedding.jpg': 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&h=1080&fit=crop',
  'gallery-1.jpg': 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=800&h=1000&fit=crop',
  'gallery-2.jpg': 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&h=1000&fit=crop',
  'gallery-3.jpg': 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=1000&fit=crop',
  'gallery-4.jpg': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop',
  'gallery-5.jpg': 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&h=1000&fit=crop',
  'gallery-6.jpg': 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&h=1000&fit=crop',
};

// Download function
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const https = require('https');
    https.get(url, (response) => {
      const file = fs.createWriteStream(filepath);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filepath, () => {}); // Delete on error
      reject(err);
    });
  });
}

async function downloadAllImages() {
  if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
  }

  console.log('Downloading placeholder images...\n');

  for (const [filename, url] of Object.entries(imageUrls)) {
    const filepath = path.join(assetsDir, filename);
    
    // Check if already exists and is a reasonable size
    if (fs.existsSync(filepath)) {
      const stats = fs.statSync(filepath);
      if (stats.size > 10000) { // More than 10KB, likely a real image
        console.log(`✓ ${filename} already exists (${Math.round(stats.size / 1024)}KB)`);
        continue;
      }
    }

    try {
      console.log(`⏳ Downloading ${filename}...`);
      await downloadImage(url, filepath);
      const stats = fs.statSync(filepath);
      console.log(`✓ ${filename} (${Math.round(stats.size / 1024)}KB)`);
    } catch (err) {
      console.error(`✗ Failed to download ${filename}: ${err.message}`);
    }
  }

  console.log('\n✓ All images ready!');
}

downloadAllImages().catch(console.error);
