#!/usr/bin/env python3
"""
Download images from Google Drive folder.

This script helps you download images from a Google Drive folder.
You'll need to either:
1. Use gdown for individual files or zip files
2. Use Google Drive API for folder access

Instructions:
- If you have a shareable ZIP file, use gdown
- If you need folder access, set up Google Drive API credentials
"""

import os
import sys
from pathlib import Path

# Google Drive folder link
DRIVE_FOLDER_ID = "1oa-kSs18iY93jZb30YjvycaOrLK9BGb5"

def download_with_gdown():
    """
    Method 1: If you can export the Drive folder as a ZIP, use gdown.
    """
    try:
        import gdown
    except ImportError:
        print("Installing gdown...")
        os.system("pip install gdown")
        import gdown
    
    # Create downloads directory
    downloads_dir = Path("images/raw")
    downloads_dir.mkdir(parents=True, exist_ok=True)
    
    print("=" * 60)
    print("Google Drive Image Downloader")
    print("=" * 60)
    print()
    print("Option 1: Download from ZIP file")
    print("1. Go to your Google Drive folder")
    print("2. Right-click folder → Download")
    print("3. Extract ZIP to 'images/raw' folder")
    print()
    print("Option 2: Download individual files")
    print("If you have shareable links for each file, run:")
    print("  gdown 'YOUR_SHAREABLE_LINK' -O 'images/raw/imagename.jpg'")
    print()
    print("Option 3: Use Google Drive API (requires setup)")
    print("See: https://developers.google.com/drive/api/quickstart/python")
    print()
    
    # Check if images already exist
    existing_images = list(downloads_dir.glob("*"))
    if existing_images:
        print(f"Found {len(existing_images)} existing images in {downloads_dir}/")
        
    print()
    print("If you downloaded the ZIP file manually, extract it to 'images/raw/'")
    print("Then run organize_images.py to shuffle and organize.")

def download_with_drive_api():
    """
    Method 2: Use Google Drive API to download files.
    Requires API credentials setup - see Google Drive API documentation.
    """
    from google.oauth2.credentials import Credentials
    from google_auth_oauthlib.flow import InstalledAppFlow
    from googleapiclient.discovery import build
    from googleapiclient.http import MediaIoBaseDownload
    import io
    
    # Scopes required for Drive API
    SCOPES = ['https://www.googleapis.com/auth/drive.readonly']
    
    downloads_dir = Path("images/raw")
    downloads_dir.mkdir(parents=True, exist_ok=True)
    
    creds = None
    # Token file stores the user's access and refresh tokens
    if os.path.exists('token.json'):
        creds = Credentials.from_authorized_user_file('token.json', SCOPES)
    
    # If no valid credentials, request authorization
    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            creds.refresh(Request())
        else:
            flow = InstalledAppFlow.from_client_secrets_file(
                'credentials.json', SCOPES)
            creds = flow.run_local_server(port=0)
        # Save credentials for next run
        with open('token.json', 'w') as token:
            token.write(creds.to_json())
    
    # Build the Drive service
    service = build('drive', 'v3', credentials=creds)
    
    # List files in folder
    results = service.files().list(
        q=f"'{DRIVE_FOLDER_ID}' in parents",
        pageSize=100,
        fields="files(id, name)"
    ).execute()
    
    files = results.get('files', [])
    print(f"Found {len(files)} files in Drive folder")
    
    # Download each file
    for file in files:
        file_id = file['id']
        file_name = file['name']
        output_path = downloads_dir / file_name
        
        if output_path.exists():
            print(f"  Skipping {file_name} (already exists)")
            continue
        
        request = service.files().get_media(fileId=file_id)
        fh = io.BytesIO()
        downloader = MediaIoBaseDownload(fh, request)
        
        done = False
        while done is False:
            status, done = downloader.next_chunk()
            print(f"  Downloading {file_name}: {int(status.progress() * 100)}%")
        
        fh.seek(0)
        with open(output_path, 'wb') as f:
            f.write(fh.read())
    
    print(f"\nDownloaded {len(files)} images to {downloads_dir}/")

def main():
    """Main function"""
    print("Checking for available download methods...")
    print()
    
    # Check if credentials exist (API method)
    if os.path.exists('credentials.json'):
        print("Found credentials.json - attempting Google Drive API download")
        try:
            download_with_drive_api()
            return
        except Exception as e:
            print(f"API download failed: {e}")
            print("Falling back to manual instructions...")
    
    # Fall back to gdown/mannual instructions
    download_with_gdown()

if __name__ == "__main__":
    main()

