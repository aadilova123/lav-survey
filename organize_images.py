#!/usr/bin/env python3
"""
Organize downloaded images into randomized groups for Google Forms.

This script:
1. Reads all images from images/raw/
2. Randomly shuffles them
3. Groups them into sets of 10 images each
4. Copies them into organized directories for easy upload

Usage:
    python organize_images.py
"""

import os
import random
import shutil
from pathlib import Path
from typing import List

# Configuration
IMAGES_PER_FORM = 10
RANDOM_SEED = None  # Set to a number for reproducible results

def get_image_files(directory: Path) -> List[Path]:
    """Get all image files from directory"""
    image_extensions = {'.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp'}
    images = []
    
    for ext in image_extensions:
        images.extend(directory.glob(f"*{ext}"))
        images.extend(directory.glob(f"*{ext.upper()}"))
    
    return images

def organize_images():
    """Main organization function"""
    print("=" * 60)
    print("Image Organization Tool")
    print("=" * 60)
    print()
    
    # Setup paths
    raw_dir = Path("images/raw")
    forms_dir = Path("images/forms")
    upload_dir = Path("images/upload_to_drive")
    
    # Create directories
    forms_dir.mkdir(parents=True, exist_ok=True)
    upload_dir.mkdir(parents=True, exist_ok=True)
    
    # Check if raw directory exists
    if not raw_dir.exists():
        print(f"ERROR: {raw_dir} not found!")
        print()
        print("Please:")
        print("1. Download images from Google Drive")
        print("2. Extract them to 'images/raw/' folder")
        print("3. Run this script again")
        return
    
    # Get all images
    all_images = get_image_files(raw_dir)
    
    if not all_images:
        print(f"ERROR: No images found in {raw_dir}/")
        print()
        print("Please add images to the 'images/raw/' folder and try again.")
        return
    
    print(f"Found {len(all_images)} images")
    print()
    
    # Set random seed for reproducibility (optional)
    if RANDOM_SEED is not None:
        random.seed(RANDOM_SEED)
        print(f"Using random seed: {RANDOM_SEED}")
    
    # Shuffle images
    shuffled_images = all_images.copy()
    random.shuffle(shuffled_images)
    print("✓ Shuffled images randomly")
    print()
    
    # Calculate number of forms needed
    num_forms = (len(shuffled_images) + IMAGES_PER_FORM - 1) // IMAGES_PER_FORM
    print(f"Will create {num_forms} forms with ~{IMAGES_PER_FORM} images each")
    print()
    
    # Create form directories and copy images
    print("Organizing images into form groups...")
    form_info = []
    
    for form_num in range(num_forms):
        # Calculate image range for this form
        start_idx = form_num * IMAGES_PER_FORM
        end_idx = min(start_idx + IMAGES_PER_FORM, len(shuffled_images))
        form_images = shuffled_images[start_idx:end_idx]
        
        # Create form directory
        form_dir = forms_dir / f"form_{form_num + 1:03d}"
        form_dir.mkdir(exist_ok=True)
        
        # Copy images to form directory
        for idx, img_path in enumerate(form_images, 1):
            # Create a clean filename
            file_ext = img_path.suffix
            new_filename = f"image_{idx:02d}{file_ext}"
            dest_path = form_dir / new_filename
            
            shutil.copy2(img_path, dest_path)
        
        # Also copy to upload directory with form prefix
        upload_form_dir = upload_dir / f"form_{form_num + 1:03d}"
        upload_form_dir.mkdir(exist_ok=True)
        
        for idx, img_path in enumerate(form_images, 1):
            file_ext = img_path.suffix
            new_filename = f"form_{form_num + 1:03d}_image_{idx:02d}{file_ext}"
            dest_path = upload_form_dir / new_filename
            shutil.copy2(img_path, dest_path)
        
        form_info.append({
            'form_num': form_num + 1,
            'num_images': len(form_images),
            'path': form_dir
        })
        
        print(f"  Form {form_num + 1:3d}: {len(form_images):2d} images → {form_dir.name}/")
    
    print()
    print("=" * 60)
    print("Organization Complete!")
    print("=" * 60)
    print()
    print(f"Created {num_forms} organized form directories:")
    print(f"  - {forms_dir}/  (for reference)")
    print(f"  - {upload_dir}/ (ready to upload to Drive)")
    print()
    
    # Create a summary file
    summary_file = Path("image_organization_summary.txt")
    with open(summary_file, 'w') as f:
        f.write("Image Organization Summary\n")
        f.write("=" * 60 + "\n\n")
        f.write(f"Total images: {len(all_images)}\n")
        f.write(f"Images per form: {IMAGES_PER_FORM}\n")
        f.write(f"Number of forms: {num_forms}\n")
        f.write(f"Random seed: {RANDOM_SEED or 'None'}\n\n")
        f.write("Form breakdown:\n\n")
        
        for info in form_info:
            f.write(f"Form {info['form_num']:3d}: {info['num_images']} images\n")
    
    print(f"Summary saved to: {summary_file}")
    print()
    print("Next steps:")
    print("1. Upload each form directory to Google Drive")
    print("2. Make folders publicly shareable")
    print("3. Create Google Forms (see form_setup_guide.md)")
    print()
    
    # Display some statistics
    print("Statistics:")
    print(f"  - Total forms: {num_forms}")
    print(f"  - Complete forms: {[i for i in form_info if i['num_images'] == IMAGES_PER_FORM]}")
    if any(i['num_images'] != IMAGES_PER_FORM for i in form_info):
        incomplete = [i for i in form_info if i['num_images'] != IMAGES_PER_FORM]
        print(f"  - Incomplete forms: {incomplete}")

def main():
    """Main entry point"""
    try:
        organize_images()
    except KeyboardInterrupt:
        print("\n\nOperation cancelled by user.")
    except Exception as e:
        print(f"\nERROR: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    main()

