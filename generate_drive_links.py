#!/usr/bin/env python3
"""
Helper script to generate Google Drive sharing links for images.

This helps you quickly get shareable links for images that you've uploaded to Drive.
"""

from pathlib import Path

def generate_link_template():
    """
    Generate a template file showing how to create Drive links.
    """
    
    output = """Google Drive Image Link Generator

INSTRUCTIONS:
1. Upload images to Google Drive folders
2. Right-click each image → "Share" → "Anyone with link can view"
3. Copy the share link
4. Convert to direct image link format

CONVERSION:
Original sharing link:
  https://drive.google.com/file/d/FILE_ID/view?usp=sharing

Extract FILE_ID (between /d/ and /view):
  https://drive.google.com/file/d/FILE_ID/view?usp=sharing
                                        ^^^^^^^^^ this part

Convert to direct image link:
  https://drive.google.com/uc?export=view&id=FILE_ID

EXAMPLE:
Original:  https://drive.google.com/file/d/1abc123def456ghi789/view
Direct:    https://drive.google.com/uc?export=view&id=1abc123def456ghi789

AUTOMATIC BATCH CONVERSION:
To convert multiple links at once, paste them below and run this script
with the --convert flag.

IMAGES TO UPLOAD:
"""
    
    # List organized images if they exist
    forms_dir = Path("images/forms")
    if forms_dir.exists():
        form_dirs = sorted(forms_dir.glob("form_*"))
        output += f"\nYou have {len(form_dirs)} forms to upload:\n\n"
        
        for form_dir in form_dirs[:10]:  # Show first 10
            images = sorted(form_dir.glob("image_*"))
            output += f"{form_dir.name}: {len(images)} images\n"
        
        if len(form_dirs) > 10:
            output += f"... and {len(form_dirs) - 10} more forms\n"
    
    print(output)
    print("\n" + "="*60)
    print("\nSave this information for reference while creating your forms!")
    
    # Save to file
    Path("drive_links_template.txt").write_text(output)
    print("\nSaved template to: drive_links_template.txt")

def convert_link(drive_link):
    """
    Convert a Google Drive sharing link to a direct image link.
    """
    import re
    
    # Extract file ID from various Drive link formats
    patterns = [
        r'/d/([a-zA-Z0-9_-]+)',
        r'id=([a-zA-Z0-9_-]+)',
        r'open\?id=([a-zA-Z0-9_-]+)',
    ]
    
    file_id = None
    for pattern in patterns:
        match = re.search(pattern, drive_link)
        if match:
            file_id = match.group(1)
            break
    
    if file_id:
        direct_link = f"https://drive.google.com/uc?export=view&id={file_id}"
        return direct_link
    else:
        return "ERROR: Could not extract file ID from link"

def batch_convert_links():
    """
    Convert multiple drive links at once.
    """
    print("=" * 60)
    print("Batch Google Drive Link Converter")
    print("=" * 60)
    print()
    print("Paste your Google Drive sharing links below (one per line).")
    print("Press Enter on an empty line when done.")
    print()
    
    links = []
    while True:
        try:
            line = input("Link: ").strip()
            if not line:
                break
            links.append(line)
        except (EOFError, KeyboardInterrupt):
            print("\n")
            break
    
    if not links:
        print("No links provided.")
        return
    
    print("\n" + "=" * 60)
    print("Converted Links:")
    print("=" * 60)
    print()
    
    converted = []
    for i, link in enumerate(links, 1):
        direct_link = convert_link(link)
        print(f"Image {i:2d}: {direct_link}")
        converted.append(direct_link)
    
    print("\n" + "=" * 60)
    print("Copy and paste these into your Google Forms!")
    print("=" * 60)
    
    # Save to file
    output_file = Path("converted_links.txt")
    with open(output_file, 'w') as f:
        for link in converted:
            f.write(link + '\n')
    
    print(f"\nSaved to: {output_file}")

def main():
    import sys
    
    if len(sys.argv) > 1 and sys.argv[1] == '--convert':
        batch_convert_links()
    else:
        generate_link_template()
        
        print("\nTo convert multiple links at once:")
        print("  python generate_drive_links.py --convert")

if __name__ == "__main__":
    main()

