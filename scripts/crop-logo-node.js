#!/usr/bin/env node
/**
 * Crop empty pixels from SANCTUM logotype image using sharp
 * 
 * Install sharp first: npm install --save-dev sharp
 * Then run: node scripts/crop-logo-node.js
 */

const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const inputPath = path.join(__dirname, '../public/images/klupa.png');
const outputPath = path.join(__dirname, '../public/sanctum-logo.png');

async function cropImage() {
  try {
    // Check if input file exists
    if (!fs.existsSync(inputPath)) {
      console.error(`Error: Input file not found: ${inputPath}`);
      process.exit(1);
    }

    // Get image metadata
    const metadata = await sharp(inputPath).metadata();
    console.log(`Original size: ${metadata.width}x${metadata.height}`);

    // Extract alpha channel to find bounding box
    const { data, info } = await sharp(inputPath)
      .ensureAlpha()
      .extractChannel(3) // Alpha channel
      .raw()
      .toBuffer({ resolveWithObject: true });

    // Find bounding box of non-transparent pixels
    let minX = info.width;
    let maxX = 0;
    let minY = info.height;
    let maxY = 0;

    for (let y = 0; y < info.height; y++) {
      for (let x = 0; x < info.width; x++) {
        const idx = y * info.width + x;
        const alpha = data[idx];
        
        if (alpha > 0) {
          minX = Math.min(minX, x);
          maxX = Math.max(maxX, x);
          minY = Math.min(minY, y);
          maxY = Math.max(maxY, y);
        }
      }
    }

    if (minX >= maxX || minY >= maxY) {
      console.error('Error: Image appears to be completely transparent');
      process.exit(1);
    }

    const width = maxX - minX + 1;
    const height = maxY - minY + 1;

    console.log(`Cropped bounds: x=${minX}, y=${minY}, width=${width}, height=${height}`);

    // Crop and save
    await sharp(inputPath)
      .extract({
        left: minX,
        top: minY,
        width: width,
        height: height
      })
      .png()
      .toFile(outputPath);

    console.log(`✅ Successfully cropped image to: ${outputPath}`);
    console.log(`   New size: ${width}x${height}`);
    
  } catch (error) {
    if (error.code === 'MODULE_NOT_FOUND') {
      console.error('Error: sharp module not found.');
      console.error('Please install it with: npm install --save-dev sharp');
    } else {
      console.error('Error:', error.message);
    }
    process.exit(1);
  }
}

cropImage();
