# 🚀 Quick Setup Guide - Push to GitHub

Follow these steps to push your portfolio to GitHub:

## Step 1: Initialize Git

```bash
git init
git add .
git commit -m "Initial commit: Modern portfolio website"
git branch -M main
```

## Step 2: Create GitHub Repository

1. Go to: https://github.com/new
2. Repository name: `PORTFOLIO`
3. Description: "My professional developer portfolio"
4. Keep it **Public**
5. **Don't** check "Initialize with README"
6. Click **"Create repository"**

## Step 3: Push to GitHub

```bash
git remote add origin https://github.com/lavanyayadawad30-lab/PORTFOLIO.git
git push -u origin main
```

## Step 4: Deploy (Optional)

### Deploy to Vercel (Recommended)

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "New Project"
4. Import your PORTFOLIO repository
5. Click "Deploy"
6. Your portfolio will be live in minutes!

### Deploy to Netlify

1. Go to https://netlify.com
2. Sign in with GitHub
3. Click "Add new site" → "Import an existing project"
4. Select your PORTFOLIO repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Click "Deploy"

## 🎉 Done!

Your portfolio is now on GitHub and can be deployed to the web!

Update the live demo link in README.md once deployed.
