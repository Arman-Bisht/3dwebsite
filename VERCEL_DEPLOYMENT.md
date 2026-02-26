# Vercel Deployment Guide

## 🚀 Quick Deployment

### Option 1: Vercel CLI (Recommended)

1. **Login to Vercel** (if not already logged in):
```bash
vercel login
```

2. **Deploy to production**:
```bash
vercel --prod
```

3. **Answer the prompts**:
   - Set up and deploy? → **Yes**
   - Which scope? → Select your account
   - Link to existing project? → **No** (for first deployment)
   - What's your project's name? → **cyberkeys** (or your choice)
   - In which directory is your code located? → **./** (press Enter)
   - Want to override settings? → **No** (press Enter)

4. **Wait for deployment** (~1-2 minutes)

5. **Get your URL**: Vercel will show your live URL!

---

### Option 2: Vercel Dashboard (Easiest)

1. **Go to**: https://vercel.com/new

2. **Import Git Repository**:
   - Click "Add New Project"
   - Import your GitHub/GitLab repository
   - OR use "Import Third-Party Git Repository"

3. **Configure Project**:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Click "Deploy"**

5. **Done!** Your site will be live in ~2 minutes

---

### Option 3: Manual Deployment

If you don't have a Git repository:

1. **Initialize Git** (if not already):
```bash
git init
git add .
git commit -m "Initial commit"
```

2. **Push to GitHub**:
```bash
# Create a new repo on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

3. **Import to Vercel** from GitHub (Option 2 above)

---

## 📋 Pre-Deployment Checklist

- [x] Build succeeds: `npm run build` ✅
- [x] All images in `public/` folder ✅
- [x] Audio file in `public/` folder ✅
- [x] `vercel.json` configured ✅
- [ ] Environment variables set (if any)
- [ ] Custom domain configured (optional)

---

## 🔧 Vercel Configuration

The `vercel.json` file is already configured with:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

This ensures:
- ✅ Correct build command
- ✅ Correct output directory
- ✅ SPA routing works
- ✅ All assets served correctly

---

## 🌐 After Deployment

### Your site will be available at:
```
https://your-project-name.vercel.app
```

### Test checklist:
1. ✅ Page loads
2. ✅ Images load (all 82 frames)
3. ✅ Audio loads
4. ✅ Scroll animation works
5. ✅ Audio syncs with scroll
6. ✅ Mobile responsive

---

## 🎯 Custom Domain (Optional)

1. Go to your project on Vercel dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions
5. Wait for DNS propagation (~5-60 minutes)

---

## 🐛 Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### Images Don't Load
- Check `public/` folder has all 82 WebP files
- Check file names match pattern: `keyboard-assembly_000.webp` to `keyboard-assembly_081.webp`

### Audio Doesn't Work
- Check `public/keyboard-assembly.mp3` exists
- Check file size is reasonable (~220KB)
- Test locally first: `npm run preview`

### Deployment Stuck
- Cancel with `Ctrl+C`
- Try again: `vercel --prod`
- Or use Vercel Dashboard (Option 2)

---

## 📊 Deployment Stats

**Expected deployment time**: 1-2 minutes
**Expected build time**: 5-10 seconds
**Total project size**: ~28MB (27MB images + 1MB code)
**Bandwidth**: Vercel free tier includes 100GB/month

---

## 🎉 Success!

Once deployed, share your link:
```
🔗 https://your-project-name.vercel.app
```

Your premium keyboard website with buttery smooth scroll animation is now live! 🚀✨

---

## 📝 Quick Commands Reference

```bash
# Deploy to production
vercel --prod

# Deploy to preview (staging)
vercel

# Check deployment status
vercel ls

# View logs
vercel logs

# Remove deployment
vercel rm PROJECT_NAME
```

---

## 💡 Pro Tips

1. **Enable Analytics**: Go to Vercel dashboard → Analytics
2. **Set up monitoring**: Enable Web Vitals tracking
3. **Optimize images**: Already done with WebP! ✅
4. **Enable caching**: Vercel does this automatically
5. **Use CDN**: Vercel's global CDN is automatic

---

Need help? Check Vercel docs: https://vercel.com/docs
