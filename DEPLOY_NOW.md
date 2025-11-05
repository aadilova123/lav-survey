# Quick Deployment Guide

## Easiest Method: GitHub + Vercel Dashboard (No CLI Needed!)

### Step 1: Push to GitHub

If you already have a GitHub repo:
```bash
git remote -v  # Check if remote exists
git add .
git commit -m "Ready for deployment"
git push
```

If you DON'T have a GitHub repo yet:
1. Go to https://github.com/new
2. Create a new repository (e.g., "lav-survey")
3. Don't initialize with README
4. Then run:
```bash
git remote add origin https://github.com/YOUR_USERNAME/lav-survey.git
git branch -M main
git add .
git commit -m "Initial commit"
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to https://vercel.com
2. Sign up/Login (you can use GitHub account)
3. Click "Add New Project"
4. Import your GitHub repository
5. Click "Deploy"
6. Wait 30 seconds - your site is live! 🎉

### Step 3: Access Your Site

- **Main Survey**: `https://YOUR_PROJECT.vercel.app`
- **Admin Panel**: `https://YOUR_PROJECT.vercel.app/admin`

---

## Alternative: Install Vercel Locally (No sudo needed)

If you prefer CLI but don't want to use sudo:

```bash
# Install Vercel locally (no -g flag)
npm install vercel

# Then run it with npx
npx vercel
```

---

## Important: Before Deploying

1. **Change Admin Password** in `admin.html` (line ~137):
   ```javascript
   const ADMIN_PASSWORD = 'YOUR_SECURE_PASSWORD_HERE';
   ```

2. **Update Google Drive API Key** restrictions to include your Vercel domain

---

## That's it! Your survey is live on Vercel! 🚀

