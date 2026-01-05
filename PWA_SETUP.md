# PWA Setup Guide for iOS

Your app is now configured as a Progressive Web App (PWA) that can be installed on iOS devices!

## What's Been Set Up

✅ PWA manifest file (`public/manifest.json`)
✅ iOS-specific meta tags in `index.html`
✅ Service worker for offline capability
✅ App icons configuration

## Creating App Icons

You need to create two icon files in the `public` folder:

1. **`icon-192.png`** - 192x192 pixels
2. **`icon-512.png`** - 512x512 pixels

### Quick Options:

1. **Use an online tool**: 
   - Go to https://www.pwabuilder.com/imageGenerator
   - Upload your logo/icon
   - Download the generated icons

2. **Use a design tool**:
   - Create a square icon (at least 512x512)
   - Export as PNG
   - Resize to 192x192 and 512x512
   - Save as `icon-192.png` and `icon-512.png` in the `public` folder

3. **Temporary placeholder**:
   - You can use the existing `favicon.ico` as a reference
   - Or create simple colored squares for testing

## Testing on iOS

### Method 1: Real iOS Device (Recommended)

1. **Build and deploy your app** to a server (or use a local network):
   ```bash
   npm run build
   npm run preview
   ```

2. **Access from iOS device**:
   - Make sure your iPhone/iPad is on the same network
   - Find your computer's IP address
   - Open Safari on iOS and go to `http://YOUR_IP:8080`

3. **Install to Home Screen**:
   - Tap the Share button (square with arrow)
   - Scroll down and tap "Add to Home Screen"
   - Customize the name if needed
   - Tap "Add"
   - The app will now appear on your home screen like a native app!

### Method 2: iOS Simulator (for development)

1. **Install Xcode** (if on Mac)
2. **Open iOS Simulator**:
   ```bash
   open -a Simulator
   ```
3. **Run your dev server**:
   ```bash
   npm run dev
   ```
4. **In Simulator Safari**, navigate to `http://localhost:8080`
5. **Add to Home Screen** using the same steps as above

### Method 3: Test on Desktop Safari

1. **Run your dev server**:
   ```bash
   npm run dev
   ```

2. **Open Safari** (not Chrome/Firefox - they don't support iOS PWA features)

3. **Enable Develop menu**:
   - Safari → Preferences → Advanced → Check "Show Develop menu"

4. **Test responsive design**:
   - Develop → Enter Responsive Design Mode
   - Select iPhone/iPad device
   - Test the "Add to Home Screen" functionality

## Features When Installed

When installed on iOS, your app will:
- ✅ Launch in fullscreen (no Safari UI)
- ✅ Have its own icon on the home screen
- ✅ Work offline (with service worker)
- ✅ Feel like a native iOS app
- ✅ Support splash screen on launch

## Troubleshooting

**Icons not showing?**
- Make sure icon files are in the `public` folder
- Clear browser cache
- Check that paths in `manifest.json` are correct

**"Add to Home Screen" not appearing?**
- Make sure you're using Safari (not Chrome)
- The site must be served over HTTPS (or localhost)
- Check that manifest.json is accessible

**Service worker not registering?**
- Check browser console for errors
- Make sure you're running on a server (not file://)
- HTTPS or localhost required

## Next Steps

1. Create your app icons (192x192 and 512x512 PNG files)
2. Test on a real iOS device for the best experience
3. Consider adding a splash screen image for iOS
4. Deploy to a hosting service (Vercel, Netlify, etc.) for easy access

## Deployment

For production, deploy to a service like:
- **Vercel**: `vercel deploy`
- **Netlify**: `netlify deploy`
- **GitHub Pages**: Configure in repository settings

Make sure your hosting service supports:
- HTTPS (required for PWA)
- Proper MIME types for manifest.json
