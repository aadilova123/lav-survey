# Website Survey Setup Guide

You now have a beautiful, functional web survey that shows random images from your Google Drive!

## Quick Start (5 minutes)

### Option 1: Use GitHub Pages (Free, No Setup Required)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_REPO_URL
   git push -u origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repo → Settings → Pages
   - Source: Deploy from branch `main`
   - Your site will be live at `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

3. **Configure API:**
   - Edit `script.js`
   - Replace `YOUR_API_KEY_HERE` with your Google Drive API key

### Option 2: Use Python Simple Server (Local Testing)

1. **Run local server:**
   ```bash
   python3 -m http.server 8000
   ```

2. **Open in browser:**
   - Go to `http://localhost:8000`

### Option 3: Deploy to Netlify (Free, Easy)

1. **Sign up:** https://netlify.com
2. **Drag and drop** your project folder
3. **Done!** Your site is live instantly

## Getting Google Drive API Key

To fetch images from your Google Drive folder, you need an API key:

### Steps:

1. **Go to Google Cloud Console:**
   - Visit https://console.cloud.google.com

2. **Create a project:**
   - Click "Select a project" → "New Project"
   - Name it "Image Survey" → Create

3. **Enable Drive API:**
   - Go to "APIs & Services" → "Library"
   - Search for "Google Drive API"
   - Click "Enable"

4. **Create API Key:**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "API Key"
   - Copy your API key

5. **Configure API Key:**
   - Click on your newly created API key
   - Under "API restrictions":
     - Select "Restrict key"
     - Choose "Google Drive API"
   - Under "Application restrictions":
     - Select "HTTP referrers"
     - Add: `https://YOUR_DOMAIN.com/*` (or `http://localhost:8000/*` for local)

6. **Add to your website:**
   - Open `script.js`
   - Find line: `DRIVE_API_KEY: 'YOUR_API_KEY_HERE'`
   - Replace with your actual API key

## Alternative: Using Public Drive Links (No API Key)

If you don't want to set up the API key, you can manually add image URLs:

### Method 1: Update script.js

Replace the `loadImagesFromDrive()` function with a static list:

```javascript
// Load images from Google Drive
async function loadImagesFromDrive() {
    console.log('Loading images from Google Drive...');
    
    // Add your image URLs here
    const imageUrls = [
        'https://drive.google.com/uc?export=view&id=IMAGE_ID_1',
        'https://drive.google.com/uc?export=view&id=IMAGE_ID_2',
        'https://drive.google.com/uc?export=view&id=IMAGE_ID_3',
        // Add more URLs...
    ];
    
    // Randomly select images for this survey
    const shuffled = imageUrls.sort(() => 0.5 - Math.random());
    surveyState.images = shuffled.slice(0, CONFIG.NUM_IMAGES).map((url, index) => ({
        id: `img_${index}`,
        name: `Image ${index + 1}`,
        url: url
    }));
    
    console.log(`Selected ${surveyState.images.length} images for survey`);
}
```

### Method 2: Use the Helper Script

Run this to help generate direct image links:

```bash
python generate_drive_links.py --convert
```

## Features

Your survey website includes:

✅ **Randomized Image Selection** - Each visit shows different images  
✅ **Beautiful Modern UI** - Professional gradient design  
✅ **Progress Tracking** - See how many images completed  
✅ **Responsive Design** - Works on mobile, tablet, desktop  
✅ **Local Storage** - Results saved in browser  
✅ **CSV Export** - Download all results  
✅ **Session Management** - Track multiple surveys  
✅ **Animated Transitions** - Smooth, polished experience  

## Customization

### Change Number of Images

Edit `script.js`:
```javascript
const CONFIG = {
    NUM_IMAGES: 10, // Change to any number you want
    // ...
};
```

### Customize Styling

Edit `styles.css`:
- Change colors in `:root` variables
- Modify button styles
- Adjust layout for your brand

### Add Questions

Edit `index.html` to add text questions:
```html
<div class="question-section">
    <label>What emotions does this image evoke?</label>
    <textarea></textarea>
</div>
```

## Collecting Responses

### Method 1: Local Storage (Current)

Results are saved in browser's localStorage:
- Works offline
- Limited to local browser
- Good for testing/personal use

### Method 2: Google Sheets (Recommended)

**Option A: Use Google Apps Script**

Create a webhook that saves to Google Sheets:

```javascript
async function saveToGoogleSheets(results) {
    await fetch('YOUR_GOOGLE_APPS_SCRIPT_URL', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(results)
    });
}
```

**Option B: Use Formspree or similar**

1. Sign up at https://formspree.io
2. Get your form endpoint
3. Update `completeSurvey()` to send data:

```javascript
async function completeSurvey() {
    // ... existing code ...
    
    // Send to Formspree
    await fetch('https://formspree.io/f/YOUR_ENDPOINT', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(results)
    });
}
```

### Method 3: Your Own Backend

Create a simple Node.js/Flask/Django server to collect responses and save to database.

## Testing

1. **Test image loading:**
   - Open browser console (F12)
   - Check for errors
   - Verify images load correctly

2. **Test ratings:**
   - Complete a survey
   - Download CSV
   - Verify data is correct

3. **Test on mobile:**
   - Use browser's responsive mode
   - Test on actual phone if possible

## Troubleshooting

### Images not loading?

**Check:**
1. Drive folder is public ("Anyone with link can view")
2. API key is correct
3. Drive API is enabled
4. Browser console for specific errors

### Rating not saving?

**Check:**
1. Browser allows localStorage
2. Check browser console for errors
3. Try incognito mode

### API quota exceeded?

**Solutions:**
1. Use static image URLs instead
2. Create multiple API keys
3. Add caching layer

## Next Steps

1. ✅ Get Google Drive API key
2. ✅ Test locally with `python3 -m http.server 8000`
3. ✅ Deploy to GitHub Pages or Netlify
4. ✅ Share link with participants
5. ✅ Collect and analyze results

## Support

- Google Drive API Docs: https://developers.google.com/drive/api
- GitHub Pages Docs: https://pages.github.com
- Netlify Docs: https://docs.netlify.com

## Security Notes

⚠️ **Important:**
- Don't commit API keys to GitHub
- Add `script.js` with API key to `.gitignore`
- Use environment variables for sensitive data
- Restrict API key to your domain

## Alternative: All-in-One Solution

For a completely managed solution without coding:
- **Google Forms** (simple, but no randomization)
- **Qualtrics** (professional, has randomization)
- **Typeform** (beautiful, question randomization)
- **LimeSurvey** (open source, customizable)

Your custom website gives you full control! 🎉

