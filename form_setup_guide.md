# Google Forms Setup Guide: Randomized Image Rating Survey

## Overview
Since Google Forms doesn't support native image randomization, this guide covers workarounds to create your survey.

## Method 1: Pre-Organized Forms (Recommended)

This method creates multiple Google Forms, each with a pre-shuffled set of 10 images.

### Steps

1. **Prepare your images**
   - Use `organize_images.py` to create groups of 10 randomized images
   - Upload each group to a separate folder in Google Drive
   - Make each folder publicly accessible (share → "Anyone with the link")

2. **Create the first Google Form**
   - Go to [forms.google.com](https://forms.google.com)
   - Create a new form
   - Title: "Aesthetic Rating Survey - Part 1"

3. **Add image questions**
   For EACH of the 10 images:
   - Click "+ Add question"
   - Select "Multiple choice" or "Linear scale"
   - Title: "Rate this image"
   - Click image icon in the question
   - Insert image from URL
   - Paste the Google Drive image URL (convert to direct link format if needed)
   
4. **Convert Google Drive URLs**
   - Original URL: `https://drive.google.com/file/d/FILE_ID/view?usp=sharing`
   - Direct link: `https://drive.google.com/uc?export=view&id=FILE_ID`
   
   To get FILE_ID:
   - Share the image → Copy link
   - Extract the ID between `/d/` and `/view`

5. **Add rating scale**
   - Set options to "Strongly Dislike", "Dislike", "Neutral", "Like", "Strongly Like"
   - Or use Linear scale: 1-5
   - Make question required

6. **Duplicate for additional forms**
   - Create new forms for each group of 10 images
   - Title each uniquely (Part 2, Part 3, etc.)

7. **Distribute to participants**
   - Send all forms at once
   - Participants complete whichever forms you assign
   - Each person sees different forms (different image sets)

## Method 2: Single Form with Section Randomization (Advanced)

Creates one form but uses sections to simulate randomization.

### Limitations
- Cannot truly randomize per respondent
- Requires careful setup and testing

### Steps

1. **Create 10+ sections**
   - Each section = one image + rating question
   - Add section breaks between images

2. **Configure branching**
   - In each section settings, add "Go to section based on answer"
   - Requires conditional logic (complex to set up truly random)

3. **Better Alternative**: Create 10 versions of sections
   - Section 1A, 1B, 1C... (10 versions)
   - Each shows a different image
   - Branch randomly at the start
   - Very complex to manage

**Not recommended for 200 images** - too cumbersome.

## Method 3: External Survey Tool (Best for True Randomization)

For true per-respondent randomization, consider:

### Qualtrics
- Free tier available
- Native randomization features
- Image rotation per respondent
- https://www.qualtrics.com

### LimeSurvey
- Open source
- Host yourself or use cloud version
- Randomization built-in
- https://www.limesurvey.org

### Typeform
- Beautiful interface
- Question randomization
- Free tier limits
- https://www.typeform.com

## Recommendation

**Use Method 1** for your use case:
- Simple to implement
- Reliable and tested
- Easy to analyze results
- No external dependencies beyond Google Forms/Drive

**Workflow:**
1. Randomize 2000 images into 200 groups of 10
2. Create 200 Google Forms (or batch create with script)
3. Send forms to participants in batches
4. Each participant gets N random forms
5. Combine responses in Google Sheets

## Alternative: Automated Form Creation

If you have basic Python/Google Apps Script knowledge, you can automate form creation:
- Use Google Apps Script to create forms programmatically
- Use gspread library to batch create forms
- See `automated_form_creation.py` (if created)

## Response Collection

All Google Forms responses go to Google Sheets automatically:
- Each form → one spreadsheet
- Easy to combine multiple responses
- Can export to CSV/Excel for analysis

## Tips

1. **Image optimization**: Compress images before uploading to speed up loading
2. **Consent**: Add a brief intro explaining the survey purpose
3. **Instructions**: Clearly explain the rating scale
4. **Testing**: Always test forms with different devices/browsers
5. **Anonymity**: Use "Don't collect email addresses" if anonymity needed
6. **Progress**: Turn on "Show progress bar" for multi-part surveys

## Next Steps

1. Run `organize_images.py` to create randomized groups
2. Upload images to Google Drive
3. Create your first form manually to understand the process
4. Scale up or automate for remaining forms

