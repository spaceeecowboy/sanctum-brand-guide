#!/usr/bin/env node
/**
 * Crop empty pixels from logo.png
 * Run: node scripts/crop-logo-now.js
 */

const fs = require('fs');
const path = require('path');

const inputPath = path.join(__dirname, '../public/images/logo.png');
const outputPath = path.join(__dirname, '../public/images/logo.png'); // Overwrite

async function cropImage() {
  try {
    // Try to require sharp
    const sharp = require('sharp');
    
    console.log('Loading image...');
    const image = sharp(inputPath);
    const metadata = await image.metadata();
    
    console.log(`Original size: ${metadata.width}x${metadata.height}`);
    
    // Get the alpha channel to find bounding box
    const { data, info } = await image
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
        
        // Check if pixel is not transparent (alpha > 0)
        // Also check if it's not pure black (for RGB images without alpha)
        if (alpha > 0) {
          minX = Math.min(minX, x);
          maxX = Math.max(maxX, x);
          minY = Math.min(minY, y);
          maxY = Math.max(maxY, y);
        }
      }
    }
    
    // Also check RGB values for black background removal
    const rgbData = await image
      .ensureAlpha()
      .raw()
      .toBuffer();
    
    const channels = metadata.channels || 4;
    for (let y = 0; y < info.height; y++) {
      for (let x = 0; x < info.width; x++) {
        const idx = (y * info.width + x) * channels;
        const r = rgbData[idx];
        const g = rgbData[idx + 1];
        const b = rgbData[idx + 2];
        const a = channels > 3 ? rgbData[idx + 3] : 255;
        
        // If pixel is not black and not transparent
        if (!(r === 0 && g === 0 && b === 0) && a > 0) {
          minX = Math.min(minX, x);
          maxX = Math.max(maxX, x);
          minY = Math.min(minY, y);
          maxY = Math.max(maxY, y);
        }
      }
    }
    
    if (minX >= maxX || minY >= maxY) {
      console.error('Error: Could not find content to crop');
      process.exit(1);
    }
    
    const width = maxX - minX + 1;
    const height = maxY - minY + 1;
    
    // Add some padding (10px on each side)
    const padding = 10;
    const finalX = Math.max(0, minX - padding);
    const finalY = Math.max(0, minY - padding);
    const finalWidth = Math.min(metadata.width - finalX, width + (padding * 2));
    const finalHeight = Math.min(metadata.height - finalY, height + (padding * 2));
    
    console.log(`Cropping to: x=${finalX}, y=${finalY}, width=${finalWidth}, height=${finalHeight}`);
    
    // Crop and save
    await sharp(inputPath)
      .extract({
        left: finalX,
        top: finalY,
        width: finalWidth,
        height: finalHeight
      })
      .png()
      .toFile(outputPath);
    
    console.log(`✅ Successfully cropped logo!`);
    console.log(`   New size: ${finalWidth}x${finalHeight}`);
    
  } catch (error) {
    if (error.code === 'MODULE_NOT_FOUND') {
      console.error('Error: sharp module not found.');
      console.error('\nPlease install it with:');
      console.error('  npm install --save-dev sharp');
      console.error('\nOr install ImageMagick and use:');
      console.error('  convert public/images/logo.png -trim +repage public/images/logo.png');
    } else {
      console.error('Error:', error.message);
      console.error(error.stack);
    }
    process.exit(1);
  }
}

cropImage();
