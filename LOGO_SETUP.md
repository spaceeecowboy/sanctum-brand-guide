# SANCTUM Logotype Setup

The SANCTUM logotype has been integrated into the navigation and brand page. To crop empty pixels from the image, use one of these methods:

## Option 1: Using ImageMagick (Recommended)

1. Install ImageMagick:
   ```bash
   brew install imagemagick
   ```

2. Run the crop script:
   ```bash
   ./scripts/crop-logo.sh
   ```

   Or manually:
   ```bash
   convert public/images/klupa.png -trim +repage public/sanctum-logo.png
   ```

## Option 2: Using Online Tools

1. Go to https://www.iloveimg.com/crop-image
2. Upload `public/images/klupa.png`
3. Use "Auto crop" or manually crop empty pixels
4. Download and save as `public/sanctum-logo.png`

## Option 3: Using Node.js with sharp

1. Install sharp:
   ```bash
   npm install --save-dev sharp
   ```

2. Run:
   ```bash
   node scripts/crop-logo-node.js
   ```

## Current Status

- ✅ Logo integrated in navigation component
- ✅ Logo integrated in brand page
- ⏳ Image cropping needed (use one of the methods above)

The logo is currently using the original image with CSS `object-contain` to handle sizing. After cropping, the logo will display more efficiently.
