# 🎉 Welcome! Start Here

You now have a **complete web-based image survey** ready to use!

## ⚡ Super Quick Start (30 seconds)

**Just want to see it work?**

Try the demo first (no setup needed!):

1. Open `demo.html` in your web browser
2. Click "Start Demo"
3. See how your survey will look and work!

Or try the real version:
1. Open `index.html` in your web browser
2. Click "Start Survey"
3. See the UI!

*(Note: Images won't load until you add your Google Drive API key - that's why we have the demo!)*

---

## 🚀 Full Setup (15 minutes)

### Step 1: Get Your Google Drive API Key (5 min)

**Easy way:**
1. Open `api-key-setup.html` in your browser
2. Follow the step-by-step instructions
3. Copy your API key

**Manual way:**
1. Go to https://console.cloud.google.com
2. Create a project
3. Enable "Google Drive API"
4. Create an API key
5. Restrict it to Google Drive API

### Step 2: Add API Key to Your Survey (1 min)

1. Open `script.js` in a text editor
2. Find this line (around line 7):
   ```javascript
   DRIVE_API_KEY: 'YOUR_API_KEY_HERE',
   ```
3. Replace `YOUR_API_KEY_HERE` with your actual API key
4. Save the file

### Step 3: Test Locally (2 min)

1. Open Terminal/Command Prompt
2. Navigate to this folder:
   ```bash
   cd "/Users/aanaadilova/Desktop/Aesthetic database"
   ```
3. Run the server:
   ```bash
   python3 -m http.server 8000
   ```
4. Open your browser:
   - Go to: `http://localhost:8000`
   - Start the survey!

### Step 4: Make Your Drive Folder Public (2 min)

For images to load, your Google Drive folder needs to be public:

1. Go to your [Google Drive folder](https://drive.google.com/drive/folders/1oa-kSs18iY93jZb30YjvycaOrLK9BGb5)
2. Click "Share" (top right)
3. Click "Change"
4. Select "Anyone with the link"
5. Click "Done"

### Step 5: Deploy Your Survey (5 min)

**Option A: GitHub Pages (Free & Easy)**
1. Create a GitHub account (if you don't have one)
2. Create a new repository
3. Upload all files (except keep `script.js` with your API key private)
4. Go to Settings → Pages
5. Enable GitHub Pages
6. Your survey is live!

**Option B: Netlify (Drag & Drop)**
1. Go to https://netlify.com
2. Sign up (free)
3. Drag your project folder
4. Done! Live in seconds.

---

## 📁 Your Project Files

```
🌐 YOUR WEBSITE
├── index.html              ← Main survey page
├── styles.css              ← Beautiful styling  
├── script.js               ← Survey logic + API
└── api-key-setup.html      ← API setup helper

📖 DOCUMENTATION  
├── START_HERE.md           ← You are here!
├── WEBSITE_SETUP.md        ← Detailed setup guide
├── README.md               ← Full project overview
└── QUICKSTART.md           ← Fast reference

🛠️ OPTIONAL TOOLS (for Google Forms approach)
├── organize_images.py      ← Organize images into groups
├── download_images.py      ← Download from Drive
└── form_setup_guide.md     ← Forms instructions
```

---

## ✨ What You Have

Your survey website includes:

✅ **True Randomization** - Each user sees different random images  
✅ **Beautiful Modern UI** - Professional gradient design  
✅ **Progress Tracking** - See survey progress  
✅ **Mobile Responsive** - Works on all devices  
✅ **CSV Export** - Download results easily  
✅ **Multiple Sessions** - Track different surveys  
✅ **Smooth Animations** - Polished experience  

---

## 🎯 Next Steps

**Just testing?**
- ✅ You're done! Keep using `python3 -m http.server 8000`

**Want to share?**
- Deploy to GitHub Pages or Netlify
- Send link to participants
- Collect responses

**Need customization?**
- Change number of images → Edit `script.js` (line 5)
- Change colors → Edit `styles.css`
- Change rating labels → Edit `index.html`
- See `WEBSITE_SETUP.md` for details

---

## 🆘 Need Help?

**Images not loading?**
- Check Drive folder is public
- Verify API key is correct
- Check browser console for errors (F12)

**API key issues?**
- Open `api-key-setup.html` for guided help
- Make sure API key is restricted to Drive API
- Add your domain to allowed referrers

**Want alternatives?**
- See `README.md` for Google Forms approach
- Or consider Qualtrics/Typeform platforms

---

## 🎓 Learn More

- **Complete Setup:** `WEBSITE_SETUP.md`
- **Project Overview:** `README.md`  
- **Quick Reference:** `QUICKSTART.md`
- **Google Forms Approach:** `form_setup_guide.md`

---

## 🎉 You're Ready!

Your survey is ready to go. Just add your API key and deploy!

**Questions?** Check the documentation files above.

**Good luck with your survey! 🚀**

