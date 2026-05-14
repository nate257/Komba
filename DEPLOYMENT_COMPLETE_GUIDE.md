# A&P GROUP Website - Complete Deployment & Development Guide

## Quick Summary
- **Local** = Your computer (where you make changes)
- **Live** = cPanel server (what visitors see)
- **Git** = Tracks all changes (like a history/backup)
- **GitHub** = Cloud storage for your Git repository (backup + easy sharing)

---

## What is GitHub and Why Use It?

**GitHub** is like Google Drive for code:
- **Backup** - Your code is safe in the cloud
- **History** - See every change ever made
- **Easy Deployment** - cPanel can pull directly from GitHub
- **Free** - No cost for public repositories
- **Peace of Mind** - If your computer breaks, your code is still safe

Think of it like this:
```
Your Computer (Local Git) → GitHub (Backup) → cPanel Server (Live Website)
```

---

## PART 1: FIRST-TIME SETUP (Do Once)

### Step 1: Verify Git is Installed
Open PowerShell and run:
```
git --version
```
If you see a version number, you're good! If not, download from https://git-scm.com/

### Step 2: Set Up GitHub Account (Recommended)
1. Go to https://github.com
2. Sign up with email
3. Create a new repository called "komba-website"
4. Keep it **Public** (free)

### Step 3: Connect Your Local Git to GitHub (DETAILED)

#### What This Does:
- Connects your local Git repository to your GitHub account
- Allows you to backup your code to GitHub
- Makes deployment to cPanel automatic

#### Step-by-Step Process:

**3A: Open PowerShell**
- Right-click on your Desktop
- Select "Open PowerShell here" OR
- Open PowerShell normally and navigate:
  ```
  cd C:\Users\XPS\Desktop\komba\website
  ```

**3B: First Command - Add Remote**
```
git remote add origin https://github.com/YOUR_USERNAME/komba-website.git
```

What this does:
- `git remote add` = Tell Git about a remote server
- `origin` = Name of the remote (always use "origin")
- The URL = Your GitHub repository link

**Example:**
```
git remote add origin https://github.com/john123/komba-website.git
```

**3C: Second Command - Rename Branch**
```
git branch -M main
```

What this does:
- Renames your default branch to "main" (GitHub's standard)
- "M" means rename
- You might see "master" before, this changes it to "main"

**3D: Third Command - Push to GitHub**
```
git push -u origin main
```

What this does:
- `push` = Upload your code to GitHub
- `-u` = Set "upstream" (remember this remote as default)
- `origin main` = Push to "origin" remote, "main" branch

**What You'll See:**
If successful, you'll see:
```
Enumerating objects: 35, done.
Counting objects: 100% (35/35), done.
Writing objects: 100% (35/35), 6.57 KiB | 6.57 KiB/s, done.
Total 35 (delta 0), reused 0 (delta 0)
To https://github.com/YOUR_USERNAME/komba-website.git
 * [new branch]      main -> main
Branch 'main' is set to track remote branch 'main' from 'origin'.
```

#### Complete Example (Replace john123 with YOUR username):
```
cd C:\Users\XPS\Desktop\komba\website
git remote add origin https://github.com/john123/komba-website.git
git branch -M main
git push -u origin main
```

#### Verify It Worked:
After pushing, check that your code is on GitHub:
1. Go to https://github.com/YOUR_USERNAME/komba-website
2. You should see all your files (contact.html, index.html, etc.)
3. Success! ✓

#### If You Get an Error:

**Error: "fatal: 'origin' already exists"**
- You already connected once. Run this instead:
  ```
  git remote set-url origin https://github.com/YOUR_USERNAME/komba-website.git
  ```

**Error: "Authentication failed"**
- GitHub needs you to set up authentication
- Two options:

  **Option 1: Personal Access Token (Recommended)**
  1. Go to https://github.com/settings/tokens
  2. Click "Generate new token"
  3. Give it a name (e.g., "komba-website")
  4. Check boxes: `repo`, `workflow`
  5. Click "Generate token"
  6. Copy the token
  7. When Git asks for password, paste the token (not your password!)

  **Option 2: SSH Keys (More advanced)**
  - Generate SSH key: `ssh-keygen -t rsa`
  - Add to GitHub: https://github.com/settings/keys
  - Use SSH URL: `git@github.com:YOUR_USERNAME/komba-website.git`

**Error: "Repository already exists"**
- If the repo name already exists on GitHub, either:
  - Delete it on GitHub and recreate it
  - Use a different repo name (e.g., "komba-website-2")

You now have:
✓ Local copy on your computer (tracked with Git)
✓ Backup on GitHub
✓ Ready to deploy to cPanel

### Step 4: Set Up cPanel for Git Deployment
1. Log into your cPanel account
2. Find **Terminal** or **Git Version Control**
3. Execute these commands:
   ```
   cd public_html
   git clone https://github.com/YOUR_USERNAME/komba-website.git .
   ```
4. Your website is now LIVE! 🎉

---

## PART 2: DAILY WORKFLOW - Make Changes & Deploy

### Workflow Overview
```
Make Change → Test Locally → Commit to Git → Push to GitHub → Pull on cPanel
```

### Step 1: Make a Change Locally
Example: Edit contact.html
1. Open VS Code
2. Edit the file (e.g., change phone number, fix typo, add content)
3. Save the file (Ctrl+S)

### Step 2: Test Locally
1. Open your website in browser: `C:\Users\XPS\Desktop\komba\website\index.html`
2. Check that the change looks good
3. Works? Great! Move to Step 3
4. Doesn't work? Fix it and go back to Step 2

### Step 3: Commit Changes to Git
Open PowerShell in your website folder:
```
cd C:\Users\XPS\Desktop\komba\website
```

Check what changed:
```
git status
```

You'll see something like:
```
On branch main
Changes not staged for commit:
  modified:   contact.html
```

Stage the changes:
```
git add .
```

Commit with a message:
```
git commit -m "Update phone number on contact form"
```

Message tips:
- ✓ Good: "Fix contact form email" or "Update services page styling"
- ✗ Bad: "changes" or "fix"

### Step 4: Push to GitHub
```
git push origin main
```

This backs up your changes to GitHub.

### Step 5: Deploy to Live Website
SSH into your cPanel server (or use cPanel Terminal):

**Option A: Using cPanel Terminal**
1. Log into cPanel
2. Click **Terminal**
3. Run:
   ```
   cd public_html
   git pull origin main
   ```

**Option B: Using Git Version Control in cPanel**
1. Go to **Git Version Control** in cPanel
2. Find your repository
3. Click "Manage" → Click "Pull"

Your changes are NOW LIVE! 🚀

---

## PART 3: COMMON TASKS

### Task 1: Make a Small Change (Like Fixing a Typo)
```
1. Edit file in VS Code
2. Save file
3. Open PowerShell in website folder
4. git add .
5. git commit -m "Fix typo on about page"
6. git push origin main
7. In cPanel Terminal: cd public_html && git pull origin main
8. Done! Check website in browser
```

### Task 2: Add a New Image
```
1. Add image.jpg to website folder
2. Edit HTML to use: <img src="image.jpg" alt="description">
3. Save
4. git add .
5. git commit -m "Add new gallery image"
6. git push origin main
7. In cPanel: cd public_html && git pull origin main
8. Done!
```

### Task 3: Update Multiple Files
```
1. Edit contact.html, change email
2. Edit about.html, update team info
3. Save both files
4. git add .
5. git commit -m "Update contact info and team section"
6. git push origin main
7. In cPanel: cd public_html && git pull origin main
8. Done!
```

### Task 4: See Your Change History
```
git log --oneline
```
Shows all commits you've made with messages. Example:
```
ab5447c Fix email address
54a51a3 Add deployment guide
3532f68 Initial commit
```

### Task 5: Go Back to Previous Version (Undo)
If something breaks, you can revert:
```
git revert HEAD
```
Or go to a specific commit:
```
git checkout ab5447c
```

---

## PART 4: File Structure You Need to Know

```
C:\Users\XPS\Desktop\komba\website\
├── index.html          ← Home page
├── contact.html        ← Contact form (sends to apgrouptltd@gmail.com)
├── about.html          ← About page
├── services.html       ← Services page
├── team.html           ← Team page
├── gallery.html        ← Gallery page
├── style.css           ← All styling
├── script.js           ← All JavaScript
├── .git/               ← Git tracking (auto-created)
├── .gitignore          ← Files Git ignores
├── DEPLOYMENT.md       ← This guide
└── [images & docs]     ← Logo, photos, etc.
```

---

## PART 5: Troubleshooting

### Problem: "Git is not recognized"
**Solution:** Git not installed. Download from https://git-scm.com/

### Problem: "Permission denied" on cPanel
**Solution:** Make sure you own the repository or have write access

### Problem: "Merge conflict"
**Solution:** You edited the same file in two places. Run:
```
git status
```
Look for files with conflicts. Edit them manually and remove the conflict markers.

### Problem: Changes don't appear on live website
**Solution:** Did you forget to pull on cPanel?
```
cd public_html
git pull origin main
```

### Problem: "Already up to date" when pulling
**Solution:** No new changes. Make a local change first!

---

## PART 6: Email Testing

Your contact form sends to: **apgrouptltd@gmail.com**

To test:
1. Go to your live website (on cPanel domain)
2. Fill out contact form
3. Click "Send Message"
4. Check apgrouptltd@gmail.com inbox (and spam folder)
5. You should receive the message!

---

## QUICK REFERENCE COMMANDS

| Task | Command |
|------|---------|
| Check what changed | `git status` |
| Stage changes | `git add .` |
| Commit changes | `git commit -m "message"` |
| Push to GitHub | `git push origin main` |
| Pull from GitHub (cPanel) | `git pull origin main` |
| See history | `git log --oneline` |
| Go back one commit | `git revert HEAD` |

---

## SUMMARY: Your New Workflow

**Every time you want to update the website:**

1. **Local Computer:**
   - Edit file → Save → git add . → git commit -m "message" → git push origin main

2. **On cPanel:**
   - cd public_html → git pull origin main

3. **Check:**
   - Visit your website URL to see changes live

---

**You're all set! Questions? Refer back to the relevant section.**
