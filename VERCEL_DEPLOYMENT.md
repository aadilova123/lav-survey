# Deploying to Vercel

This guide will help you deploy your LAV Survey to Vercel.

## Quick Deployment (5 minutes)

### Option 1: Using Vercel CLI

1. **Install Vercel CLI** (if you don't have it):
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   cd "/Users/aanaadilova/Desktop/Aesthetic database"
   vercel
   ```

4. **Follow the prompts:**
   - Set up and deploy? Yes
   - Which scope? Your account
   - Link to existing project? No
   - Project name? lav-survey (or your choice)
   - Directory? ./
   - Override settings? No

5. **Your site is live!** You'll get a URL like: `https://lav-survey.vercel.app`

### Option 2: Using GitHub (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. **Done!** Your site is automatically deployed.

## Important Configuration

### 1. Update Admin Password

**⚠️ CRITICAL:** Before deploying, change the admin password in `admin.html`:

```javascript
const ADMIN_PASSWORD = 'YOUR_SECURE_PASSWORD_HERE';
```

**Security Tips:**
- Use a strong password (at least 12 characters)
- Don't commit sensitive passwords to Git
- Consider using environment variables for production

### 2. Update Google Drive API Key

Make sure your `script.js` has the correct API key for your domain:

```javascript
DRIVE_API_KEY: 'YOUR_API_KEY_HERE',
```

**Important:** Add your Vercel domain to Google Cloud Console API restrictions:
1. Go to Google Cloud Console
2. APIs & Services → Credentials
3. Click your API key
4. Under "Application restrictions" → "HTTP referrers"
5. Add: `https://YOUR_VERCEL_DOMAIN.vercel.app/*`

## Accessing Admin Panel

After deployment, access the admin panel at:
```
https://YOUR_DOMAIN.vercel.app/admin.html
```

Or simply:
```
https://YOUR_DOMAIN.vercel.app/admin
```

## File Structure

```
.
├── index.html          # Main survey (user-facing)
├── admin.html          # Admin panel (password protected)
├── script.js           # Survey logic
├── styles.css          # Styling
├── vercel.json         # Vercel configuration
├── package.json        # Required for Vercel
└── .vercelignore      # Files to exclude from deployment
```

## Features

✅ **Static Hosting** - Fast CDN delivery
✅ **Automatic HTTPS** - Secure connections
✅ **Custom Domain** - Add your own domain
✅ **Auto Deploy** - Deploys on every Git push
✅ **Environment Variables** - Secure configuration
✅ **Preview Deployments** - Test before production

## Troubleshooting

### Images not loading?
- Check that Google Drive folder is public
- Verify API key is correct
- Check API key restrictions in Google Cloud Console

### Admin page not working?
- Make sure `admin.html` is in the root directory
- Check browser console for errors
- Verify password in `admin.html`

### Build errors?
- Make sure `package.json` exists
- Check that all files are in the repository
- Verify `vercel.json` syntax is correct

## Next Steps

1. ✅ Change admin password in `admin.html`
2. ✅ Update Google Drive API key restrictions
3. ✅ Deploy to Vercel
4. ✅ Test the survey
5. ✅ Test admin panel access
6. ✅ Share survey link with participants

## Custom Domain

To add a custom domain:
1. Go to your Vercel project settings
2. Click "Domains"
3. Add your domain
4. Follow DNS configuration instructions

Your survey will be accessible at your custom domain!

## Support

- Vercel Docs: https://vercel.com/docs
- Vercel Support: https://vercel.com/support

---

**Note:** Results are stored in browser localStorage, so each user's data stays on their device. For server-side storage, you'd need to implement a backend API, which is beyond the scope of this static site deployment.
