# Quick Start Guide

Get your randomized image survey running quickly with these steps.

## Prerequisites

- Python 3.7 or higher installed
- Access to your Google Drive folder with images

## 5-Minute Setup

### Step 1: Download Images (2 minutes)

**Option A: Manual Download (Easiest)**
1. Go to your [Google Drive folder](https://drive.google.com/drive/folders/1oa-kSs18iY93jZb30YjvycaOrLK9BGb5)
2. Right-click the folder → "Download"
3. Wait for ZIP to download (this may take a while with 2000+ images)
4. Extract the ZIP file
5. Move all images to this project's `images/raw/` folder

**Option B: Using Download Script**
```bash
pip install gdown
python download_images.py
```
*(Note: You may still need to manually download if Drive API setup is complex)*

### Step 2: Organize Images (1 minute)

```bash
# Install Python dependencies
pip install -r requirements.txt

# Run the organization script
python organize_images.py
```

This will:
- ✅ Shuffle your 2000 images randomly
- ✅ Create 200 groups of 10 images each
- ✅ Save them to `images/forms/` and `images/upload_to_drive/`

### Step 3: Upload to Drive (10-30 minutes, depending on internet speed)

For each form folder in `images/upload_to_drive/`:

1. Go to Google Drive
2. Create a new folder: "Aesthetic Survey - Form 01"
3. Upload all 10 images from that folder
4. Right-click folder → "Share" → "Anyone with the link can view"
5. Copy the folder's share link
6. Repeat for Form 02, Form 03, etc.

**Tip:** You can upload multiple folders at once by selecting them all.

### Step 4: Create First Google Form (5 minutes)

1. Go to [forms.google.com](https://forms.google.com)
2. Click "+ Blank"
3. Title: "Aesthetic Rating Survey - Part 1"

4. **Add Image 1:**
   - Click "Add question" → Multiple choice
   - Question: "Rate this image #1"
   - Options: Dislike, Neutral, Like (or use linear scale 1-5)
   - Click the image icon in the question
   - "By URL"
   - Paste the Google Drive image URL
     - Convert URL: `https://drive.google.com/file/d/FILE_ID/view`
     - To: `https://drive.google.com/uc?export=view&id=FILE_ID`
   - Make question required ✓

5. Repeat step 4 for images #2 through #10

6. Click "Send" → Copy link
7. Save the form URL somewhere

### Step 5: Replicate for Remaining Forms (Choose Your Speed)

**Option A: Manual (Time: ~3-5 hours for 200 forms)**
- Create forms 2-200 following Step 4
- Each form takes 5-10 minutes

**Option B: Semi-Automated with Copy/Paste (Time: ~2-3 hours)**
1. Open your first form → Settings (⚙️)
2. Make a copy for each additional form
3. Update images in each copy

**Option C: Outsource / Use Alternative Tool**
- Consider Qualtrics (has free tier, better randomization)
- Or hire help on Fiverr/Upwork to create the 200 forms

### Step 6: Distribute Survey

**For truly randomized experience:**
- Each participant gets a random subset of forms
- Example: Send 5 random form links to each person
- Use a randomizer tool to assign forms to participants

**Simple alternative:**
- Send all 200 forms to participants
- Let them complete as many as they want
- Still get diverse responses

### Step 7: Collect & Analyze Results

All responses automatically save to Google Sheets:
- Each form → one spreadsheet
- Export to CSV/Excel for analysis
- Combine responses as needed

## Alternative: Use a Professional Survey Platform

If creating 200 Google Forms seems overwhelming, consider:

### **Qualtrics** (Recommended)
- ✅ Free tier available
- ✅ Native image randomization
- ✅ Professional interface
- ✅ Advanced analytics
- 🌐 https://www.qualtrics.com

### **Typeform**
- ✅ Beautiful interface
- ✅ Question randomization
- ⚠️ Free tier limits
- 🌐 https://www.typeform.com

### **LimeSurvey** (Open Source)
- ✅ Free and open source
- ✅ Randomization features
- ⚠️ Requires hosting setup
- 🌐 https://www.limesurvey.org

## Need Help?

- **Detailed guide:** See `form_setup_guide.md`
- **Script issues:** Check `README.md`
- **Images not organizing:** Make sure images are in `images/raw/` folder

## Common Issues

### "No images found" error
- Check that images are in `images/raw/` directory
- Make sure images have common extensions (.jpg, .png, etc.)

### "Images won't display in Google Forms"
- Use direct Google Drive links (see URL conversion in Step 4)
- Make sure folder is set to "Anyone with link can view"

### "200 forms is too many!"
- Start with 10-20 forms to test
- Send to small pilot group first
- Scale up based on results

## Summary

✅ **Fastest path:** Qualtrics or Typeform  
✅ **Most control:** Google Forms (but time-intensive)  
✅ **Best for testing:** Create 5-10 forms manually first  
✅ **Best for production:** Professional survey platform

Good luck with your survey!

