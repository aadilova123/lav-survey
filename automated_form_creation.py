#!/usr/bin/env python3
"""
Advanced: Automate Google Forms creation using Google Apps Script.

This is a reference script showing how you could automate form creation.
Note: Google Forms API is limited, so this uses Google Apps Script execution.
"""

import os
import json
from pathlib import Path

def generate_apps_script():
    """
    Generate Google Apps Script code to create forms programmatically.
    
    To use this:
    1. Go to https://script.google.com
    2. Create a new project
    3. Copy the generated code
    4. Run it to create forms
    """
    
    forms_dir = Path("images/forms")
    
    if not forms_dir.exists():
        print("ERROR: images/forms/ directory not found!")
        print("Run organize_images.py first.")
        return
    
    # Get all form directories
    form_dirs = sorted(forms_dir.glob("form_*"))
    
    if not form_dirs:
        print("ERROR: No form directories found!")
        print("Run organize_images.py first.")
        return
    
    # Load form structure
    forms_data = []
    for form_dir in form_dirs:
        form_num = form_dir.name
        images = sorted(form_dir.glob("image_*"))
        forms_data.append({
            'name': f"Aesthetic Survey {form_num}",
            'images': [img.name for img in images]
        })
    
    # Generate Google Apps Script
    script_code = """/**
 * Google Apps Script to create multiple Google Forms with images
 * 
 * SETUP INSTRUCTIONS:
 * 1. Go to https://script.google.com
 * 2. Create a new project
 * 3. Paste this entire code into the editor
 * 4. Upload images to Google Drive (in organized folders)
 * 5. Update the DRIVE_FOLDER_ID and folder structure as needed
 * 6. Run the 'createForms' function
 * 7. Check your Google Drive for newly created forms
 */

// Configuration
const BASE_FOLDER_ID = 'YOUR_DRIVE_FOLDER_ID'; // Update this
const NUM_FORMS = 200; // Update based on your needs

function createForms() {
  console.log('Starting form creation...');
  
  for (let i = 1; i <= NUM_FORMS; i++) {
    try {
      createSingleForm(i);
      console.log(`Created form ${i}/${NUM_FORMS}`);
    } catch (e) {
      console.error(`Error creating form ${i}: ${e}`);
    }
  }
  
  console.log('Form creation complete!');
}

function createSingleForm(formNumber) {
  // Create the form
  const form = FormApp.create(`Aesthetic Rating Survey - Part ${formNumber}`);
  
  // Set form description
  form.setDescription(
    'Please rate each image based on aesthetic appeal. ' +
    'Thank you for participating!'
  );
  
  // Allow anonymous responses
  form.setCollectEmail(false);
  form.setShowLinkToRespondAgain(false);
  form.setConfirmationMessage('Thank you for your responses!');
  
  // Add questions for each image
  for (let i = 1; i <= 10; i++) {
    // Create the question
    const item = form.addScaleItem();
    item.setTitle(`Rate this image #${i}`);
    item.setBounds(1, 5); // Scale from 1 to 5
    item.setLabels('Dislike', 'Like');
    item.setRequired(true);
    
    // Add image
    // Note: You need to have the image ID from Google Drive
    try {
      const imageBlob = DriveApp.getFileById('IMAGE_ID').getBlob();
      item.setImage(imageBlob);
    } catch (e) {
      console.warn(`Could not add image ${i} to form ${formNumber}: ${e}`);
    }
  }
  
  // Log the form URL
  console.log(`Form ${formNumber} URL: ${form.getPublishedUrl()}`);
}

// Helper function to get image IDs from Drive folder
function getImageIdsFromFolder(folderId) {
  const folder = DriveApp.getFolderById(folderId);
  const files = folder.getFiles();
  const imageIds = [];
  
  while (files.hasNext()) {
    const file = files.next();
    imageIds.push(file.getId());
  }
  
  return imageIds;
}
"""
    
    # Save the script
    script_file = Path("google_apps_script.js")
    with open(script_file, 'w') as f:
        f.write(script_code)
    
    print(f"Generated Google Apps Script: {script_file}")
    print()
    print("To use this script:")
    print("1. Go to https://script.google.com")
    print("2. Create a new project")
    print("3. Copy the code from", script_file)
    print("4. Paste into Apps Script editor")
    print("5. Update configuration variables")
    print("6. Run the 'createForms' function")
    print()
    print("NOTE: This is complex and requires:")
    print("  - Google Apps Script knowledge")
    print("  - Images already uploaded to Drive with IDs")
    print("  - Time to set up and test")
    print()
    print("RECOMMENDATION: Manual form creation or use a survey platform")
    print("  with better automation features (Qualtrics, LimeSurvey, etc.)")

def main():
    """Main function"""
    print("=" * 60)
    print("Google Apps Script Generator")
    print("=" * 60)
    print()
    print("This tool generates Apps Script code for automated form creation.")
    print()
    
    generate_apps_script()

if __name__ == "__main__":
    main()

