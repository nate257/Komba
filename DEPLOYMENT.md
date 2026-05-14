# Website Deployment Guide - A&P GROUP

## Overview
Your website is now tracked with Git, allowing you to make changes locally, version control everything, and deploy to cPanel.

## Workflow

### Local Development
1. Make changes to your files locally
2. Test in your browser
3. Commit changes to Git:
   ```
   git add .
   git commit -m "Description of changes"
   ```

### Deploy to cPanel - Option 1: Using GitHub (Recommended)

**Setup (One-time):**
1. Create a free GitHub account at https://github.com
2. Create a new repository called "komba-website"
3. Run these commands in your website folder:
   ```
   git remote add origin https://github.com/YOUR_USERNAME/komba-website.git
   git branch -M main
   git push -u origin main
   ```

**Deploy to cPanel:**
1. In cPanel, go to **Git Version Control** (or **Terminal**)
2. Clone your GitHub repo to public_html:
   ```
   cd public_html
   git clone https://github.com/YOUR_USERNAME/komba-website.git .
   ```

**Update After Changes:**
1. Make changes locally and commit:
   ```
   git add .
   git commit -m "Update contact form styling"
   git push origin main
   ```
2. In cPanel terminal, pull the latest changes:
   ```
   cd public_html
   git pull origin main
   ```

### Deploy to cPanel - Option 2: SFTP Upload (Simpler but less tracked)

1. Use an SFTP client (FileZilla, WinSCP, Cyberduck)
2. Connect to your cPanel server
3. Upload contents of your website folder to `public_html`
4. Keep your local Git repo for change tracking

### Deploy to cPanel - Option 3: cPanel File Manager (Easiest but slowest)

1. Go to cPanel → File Manager
2. Upload your files directly to public_html
3. Your local Git tracks changes for reference

## Check Git Status

To see what files have changed:
```
git status
```

To see all commit history:
```
git log --oneline
```

## Important Notes

- Keep `.gitignore` file (already created) to exclude unnecessary files
- Your `apgrouptld@gmail.com` is configured as the Git author
- All changes are tracked locally before deployment
- You can always revert to previous versions if needed

## Next Steps

1. Choose a deployment method (GitHub recommended)
2. Set up Git on your cPanel server
3. Test by making a small change and deploying
4. You're ready for production!

---
Contact form sends to: apgrouptltd@gmail.com ✓
