# Aesthetic Image Survey Project

🎨 A complete solution for creating randomized image rating surveys with your Google Drive images!

## 🚀 Quick Start (Choose Your Approach)

### ✅ Option 1: Modern Website (NEW! Recommended)

**Create a beautiful web-based survey that shows random images from Google Drive!**

```bash
# Open the website
open index.html
# OR run a local server
python3 -m http.server 8000
# Then visit: http://localhost:8000
```

**Features:**
- ✅ Beautiful modern UI with animations
- ✅ True randomization per user
- ✅ Automatic progress tracking
- ✅ Mobile-responsive design
- ✅ Export results to CSV
- ✅ Works with 2000+ images

**Setup:** See `WEBSITE_SETUP.md` for full instructions (includes API key setup).

---

### 📋 Option 2: Google Forms (Traditional)

Create multiple Google Forms for your survey using the provided tools.

**Quick Start:**
```bash
pip install -r requirements.txt
python organize_images.py  # Organize images into groups
```

**Setup:** See `form_setup_guide.md` for detailed instructions.

---

## 🎯 What This Project Does

You have 2000+ images in Google Drive and need a survey where:
- ✅ Each participant sees **different randomized images**
- ✅ Images are rated on an aesthetic scale
- ✅ Results are easily collected and analyzed
- ✅ Works for large-scale surveys

## 📁 Directory Structure

```
.
├── 🌐 WEBSITE FILES
│   ├── index.html              # Main survey website
│   ├── styles.css              # Beautiful styling
│   ├── script.js               # Survey logic + Drive API
│   ├── api-key-setup.html      # Helper for API setup
│   └── WEBSITE_SETUP.md        # Website setup guide ⭐
│
├── 📋 GOOGLE FORMS TOOLS
│   ├── download_images.py      # Download from Drive
│   ├── organize_images.py      # Shuffle & organize images
│   ├── form_setup_guide.md     # Forms creation guide
│   └── automated_form_creation.py
│
├── 🛠️ HELPER SCRIPTS
│   ├── generate_drive_links.py # Link converter
│   ├── requirements.txt        # Python dependencies
│   └── .gitignore
│
├── 📖 DOCUMENTATION
│   ├── README.md               # This file
│   ├── QUICKSTART.md           # Quick setup guide
│   └── form_setup_guide.md     # Detailed forms guide
│
└── images/                     # (Created by scripts)
    ├── raw/                    # All downloaded images
    ├── forms/                  # Organized groups
    └── upload_to_drive/        # Ready for upload
```

## 🚀 Getting Started

### For Website (Recommended)

1. **Get Google Drive API Key:**
   - Open `api-key-setup.html` in your browser
   - Follow the step-by-step guide
   - Takes ~5 minutes

2. **Configure Your Survey:**
   - Edit `script.js`
   - Add your API key
   - Adjust number of images if needed

3. **Run Locally:**
   ```bash
   python3 -m http.server 8000
   ```
   - Visit: `http://localhost:8000`

4. **Deploy:**
   - Upload to GitHub Pages (free)
   - Or use Netlify / any web host
   - See `WEBSITE_SETUP.md` for details

### For Google Forms

1. **Organize Images:**
   ```bash
   pip install -r requirements.txt
   python organize_images.py
   ```

2. **Create Forms:**
   - Follow `form_setup_guide.md`
   - Or see `QUICKSTART.md` for condensed version

## 📊 Comparison: Website vs Google Forms

| Feature | 🌐 Website | 📋 Google Forms |
|---------|-----------|----------------|
| Randomization | ✅ True randomization | ⚠️ Pre-shuffled groups |
| Setup Time | 10-15 min | 3-5 hours |
| UI/UX | ✅ Modern & polished | ⚠️ Basic |
| Mobile Experience | ✅ Excellent | ⚠️ Limited |
| Scalability | ✅ Unlimited | ⚠️ Manual work |
| Data Collection | ✅ CSV export | ✅ Built-in Sheets |
| Customization | ✅ Full control | ⚠️ Limited |

## 🎨 Demo Screenshots

Your website includes:
- Beautiful gradient design
- Smooth animations
- Progress tracking
- Emoji-based ratings
- Mobile-responsive layout
- Professional appearance

## 📚 Documentation

- **`WEBSITE_SETUP.md`** ⭐ - Complete website setup guide
- **`QUICKSTART.md`** - Fast track for both approaches
- **`api-key-setup.html`** - Interactive API key helper
- **`form_setup_guide.md`** - Google Forms detailed guide

## 🔧 Customization

### Adjust Survey Length
Edit `script.js`:
```javascript
const CONFIG = {
    NUM_IMAGES: 10,  // Change this number
};
```

### Change Design
Edit `styles.css` - Customize colors, fonts, layout!

### Modify Ratings
Edit `index.html` - Add/remove/change rating options

## 🎓 Use Cases

Perfect for:
- ✅ Aesthetic preference research
- ✅ Product design testing
- ✅ Marketing image selection
- ✅ Psychological studies
- ✅ User experience research
- ✅ Any large-scale image rating needs

## 🤝 Need Help?

**Common Issues:**
- Images not loading? → Check Drive folder is public
- API key not working? → See `api-key-setup.html`
- Want to test locally? → Run `python3 -m http.server 8000`

**Alternative Solutions:**
- Qualtrics (professional survey platform)
- Typeform (beautiful UI)
- LimeSurvey (open source)

## 📝 Next Steps

1. ✅ **Try the website first** - Open `index.html`
2. ✅ **Read** `WEBSITE_SETUP.md` for full setup
3. ✅ **Test locally** before deploying
4. ✅ **Share with participants**
5. ✅ **Collect and analyze results**

---

**Made with ❤️ for researchers, designers, and survey creators**

