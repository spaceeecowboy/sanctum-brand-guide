#!/usr/bin/env python3
"""
Crop empty pixels from logo.png
Install Pillow first: pip3 install Pillow
Then run: python3 scripts/crop-logo.py
"""

import sys
import os

try:
    from PIL import Image
    import numpy as np
    
    def crop_image(input_path, output_path):
        """Crop empty pixels from image."""
        print(f"Loading image: {input_path}")
        img = Image.open(input_path)
        
        print(f"Original size: {img.size[0]}x{img.size[1]}")
        
        # Convert to RGBA if not already
        if img.mode != 'RGBA':
            img = img.convert('RGBA')
        
        # Convert to numpy array
        data = np.array(img)
        
        # Find bounding box of non-black, non-transparent pixels
        # Get alpha channel
        alpha = data[:, :, 3]
        
        # Get RGB channels
        rgb = data[:, :, :3]
        
        # Find pixels that are not black (0,0,0) and not transparent
        # White text on black background - we want to keep white pixels
        non_black = ~np.all(rgb == [0, 0, 0], axis=2)
        non_transparent = alpha > 0
        
        # Combine conditions: pixel must be visible and not pure black
        visible = non_black & non_transparent
        
        if not np.any(visible):
            print("Error: Image appears to be completely black or transparent")
            return False
        
        # Find rows and columns with visible pixels
        rows = np.any(visible, axis=1)
        cols = np.any(visible, axis=0)
        
        if not rows.any() or not cols.any():
            print("Error: Could not find content to crop")
            return False
        
        # Get bounding box
        top = np.argmax(rows)
        bottom = len(rows) - np.argmax(rows[::-1])
        left = np.argmax(cols)
        right = len(cols) - np.argmax(cols[::-1])
        
        # Add small padding (10px)
        padding = 10
        top = max(0, top - padding)
        left = max(0, left - padding)
        bottom = min(img.size[1], bottom + padding)
        right = min(img.size[0], right + padding)
        
        # Crop the image
        cropped = img.crop((left, top, right, bottom))
        
        # Save the cropped image
        cropped.save(output_path, 'PNG', optimize=True)
        
        print(f"✅ Successfully cropped image!")
        print(f"   Cropped size: {cropped.size[0]}x{cropped.size[1]}")
        print(f"   Saved to: {output_path}")
        
        return True
    
    if __name__ == "__main__":
        input_file = os.path.join(os.path.dirname(__file__), "../public/images/logo.png")
        output_file = input_file  # Overwrite original
        
        input_file = os.path.abspath(input_file)
        output_file = os.path.abspath(output_file)
        
        if not os.path.exists(input_file):
            print(f"Error: Input file not found: {input_file}")
            sys.exit(1)
        
        if crop_image(input_file, output_file):
            print("\n✅ Logo cropped successfully!")
        else:
            sys.exit(1)

except ImportError:
    print("PIL/Pillow not available. Please install it:")
    print("  pip3 install Pillow")
    print("\nOr use ImageMagick:")
    print("  brew install imagemagick")
    print("  convert public/images/logo.png -trim +repage public/images/logo.png")
    sys.exit(1)
