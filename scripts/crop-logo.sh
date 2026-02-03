#!/bin/bash
# Script to crop empty pixels from SANCTUM logotype
# This uses ImageMagick (install via: brew install imagemagick)
# Or use an online tool like: https://www.iloveimg.com/crop-image

INPUT="/Users/markomilosavljevic/Desktop/Sanctum/public/images/klupa.png"
OUTPUT="/Users/markomilosavljevic/Desktop/Sanctum/public/sanctum-logo.png"

if command -v convert &> /dev/null; then
    echo "Cropping image with ImageMagick..."
    # Auto-crop transparent edges
    convert "$INPUT" -trim +repage "$OUTPUT"
    echo "Cropped image saved to: $OUTPUT"
elif command -v magick &> /dev/null; then
    echo "Cropping image with ImageMagick..."
    magick "$INPUT" -trim +repage "$OUTPUT"
    echo "Cropped image saved to: $OUTPUT"
else
    echo "ImageMagick not found. Please install it:"
    echo "  brew install imagemagick"
    echo ""
    echo "Or use an online tool to crop the image:"
    echo "  https://www.iloveimg.com/crop-image"
    echo "  https://remove.bg/upload"
    echo ""
    echo "Then save the cropped image as: $OUTPUT"
fi
