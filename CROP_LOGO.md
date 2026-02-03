# Crop Logo - Quick Instructions

To crop the empty pixels from `/public/images/logo.png`, use one of these methods:

## Option 1: ImageMagick (Fastest)

```bash
# Install ImageMagick (if not installed)
brew install imagemagick

# Crop the logo
convert public/images/logo.png -trim +repage public/images/logo.png
```

## Option 2: Python with Pillow

```bash
# Install Pillow
pip3 install --user Pillow

# Run the crop script
python3 scripts/crop-logo.py
```

## Option 3: Online Tool

1. Go to https://www.iloveimg.com/crop-image
2. Upload `public/images/logo.png`
3. Use "Auto crop" to remove empty pixels
4. Download and replace `public/images/logo.png`

## Option 4: Node.js with sharp

```bash
# Install sharp
npm install --save-dev sharp

# Run the crop script
node scripts/crop-logo-now.js
```

---

**Recommended:** Use Option 1 (ImageMagick) as it's the fastest and most reliable.
