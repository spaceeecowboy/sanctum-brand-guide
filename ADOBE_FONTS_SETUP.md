# Adobe Fonts Setup Guide

## Steps to Add Trajan Pro via Adobe Fonts

1. **Go to Adobe Fonts**: https://fonts.adobe.com/
2. **Sign in** with your Adobe account
3. **Create a new project** or use an existing one
4. **Add Trajan Pro** to your project:
   - Search for "Trajan Pro" in the font library
   - Click "Add to Web Project"
   - Select your project
5. **Get your Project ID**:
   - Open your project
   - Click "Web" tab
   - Copy the project ID from the embed code (it looks like: `abc1234` or `xyz7890`)
6. **Update the layout.tsx file**:
   - Replace `YOUR_PROJECT_ID` in `app/layout.tsx` with your actual project ID
   - The line should look like: `<link rel="stylesheet" href="https://use.typekit.net/abc1234.css" />`

## Font Family Names

After adding Trajan Pro to your Adobe Fonts project, the font will be available as:
- `"trajan-pro"` (lowercase with hyphen)
- Or check the "Web" tab in Adobe Fonts for the exact font-family name

## Update CSS

Once you have the project ID, the font should load automatically. The CSS in `globals.css` already references "Trajan Pro" which should work once the Adobe Fonts project is configured.
