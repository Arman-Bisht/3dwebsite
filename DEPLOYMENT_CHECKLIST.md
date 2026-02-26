# Deployment Checklist - Scroll Video Hero

## Pre-Deployment Checklist

### 📹 Video Optimization

- [ ] **Compress video file**
  ```bash
  # Target: < 10MB for web
  ffmpeg -i keyboard-assembly.mp4 -b:v 1M -c:a aac -movflags +faststart keyboard-assembly-optimized.mp4
  ```

- [ ] **Add faststart flag** (enables streaming)
  ```bash
  ffmpeg -i input.mp4 -movflags +faststart output.mp4
  ```

- [ ] **Create mobile version** (optional)
  ```bash
  ffmpeg -i input.mp4 -vf scale=1280:720 -b:v 500k keyboard-assembly-mobile.mp4
  ```

- [ ] **Test video plays in browser**
  - Navigate to: `http://localhost:3000/keyboard-assembly.mp4`
  - Should play without errors

- [ ] **Verify video has audio track**
  ```bash
  ffmpeg -i keyboard-assembly.mp4
  # Look for "Audio:" in output
  ```

### 🧪 Testing

- [ ] **Test in all major browsers**
  - [ ] Chrome/Edge (latest)
  - [ ] Firefox (latest)
  - [ ] Safari (latest)
  - [ ] Mobile Safari (iOS)
  - [ ] Chrome Mobile (Android)

- [ ] **Test scroll behavior**
  - [ ] Video plays forward when scrolling down
  - [ ] Video plays backward when scrolling up
  - [ ] Smooth playback without jitter
  - [ ] Video pauses at end of scroll

- [ ] **Test audio**
  - [ ] Muted by default
  - [ ] Unmutes after first scroll
  - [ ] Audio button toggles correctly
  - [ ] Audio syncs with video

- [ ] **Test mobile**
  - [ ] Video plays on iOS
  - [ ] Video plays on Android
  - [ ] Smooth scroll performance
  - [ ] Touch controls work
  - [ ] Audio works after interaction

- [ ] **Test accessibility**
  - [ ] Keyboard navigation works
  - [ ] Screen reader announces content
  - [ ] Reduced motion preference respected
  - [ ] ARIA labels present

- [ ] **Test performance**
  - [ ] 60fps scroll on desktop
  - [ ] Acceptable performance on mobile
  - [ ] No memory leaks (check DevTools)
  - [ ] CPU usage reasonable

### 🎨 Visual Quality

- [ ] **Check overlay effects**
  - [ ] Fog visible but not overpowering
  - [ ] Gradient vignette appropriate
  - [ ] Video content clearly visible
  - [ ] Text readable over video

- [ ] **Verify responsive design**
  - [ ] Desktop (1920x1080)
  - [ ] Laptop (1366x768)
  - [ ] Tablet (768x1024)
  - [ ] Mobile (375x667)

- [ ] **Test in different lighting**
  - [ ] Bright environment
  - [ ] Dark environment
  - [ ] Check contrast ratios

### ⚡ Performance Optimization

- [ ] **Build for production**
  ```bash
  npm run build
  ```

- [ ] **Check bundle size**
  ```bash
  # Should be reasonable (< 500KB JS)
  npm run build
  # Check dist/ folder sizes
  ```

- [ ] **Optimize images** (if any)
  - Compress to WebP format
  - Add lazy loading

- [ ] **Enable compression**
  - Gzip or Brotli on server
  - Check response headers

- [ ] **Add caching headers**
  ```
  Cache-Control: public, max-age=31536000 (for video)
  Cache-Control: public, max-age=3600 (for HTML)
  ```

### 🔒 Security

- [ ] **Remove console.logs**
  - Check for debug statements
  - Remove sensitive information

- [ ] **Validate environment variables**
  - No secrets in client code
  - Use .env for sensitive data

- [ ] **Check CORS settings**
  - Video accessible from domain
  - No CORS errors in console

- [ ] **Test HTTPS**
  - Video loads over HTTPS
  - No mixed content warnings

### 📊 Analytics (Optional)

- [ ] **Add scroll tracking**
  ```typescript
  // Track how far users scroll
  const trackScroll = (progress: number) => {
      if (progress > 0.25) analytics.track('video_25');
      if (progress > 0.50) analytics.track('video_50');
      if (progress > 0.75) analytics.track('video_75');
      if (progress > 0.95) analytics.track('video_complete');
  };
  ```

- [ ] **Track audio interactions**
  ```typescript
  const trackAudio = (enabled: boolean) => {
      analytics.track('audio_toggle', { enabled });
  };
  ```

- [ ] **Monitor performance**
  - Page load time
  - Video load time
  - Scroll FPS

### 🌐 SEO

- [ ] **Add meta tags**
  ```html
  <meta name="description" content="Premium custom keyboards with scroll-controlled assembly showcase">
  <meta property="og:title" content="CyberKeys - Premium Keyboards">
  <meta property="og:description" content="Experience precision engineering">
  <meta property="og:image" content="/og-image.jpg">
  <meta property="og:video" content="/keyboard-assembly.mp4">
  ```

- [ ] **Add structured data**
  ```json
  {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "CyberKeys Keyboard",
    "description": "Premium custom keyboard"
  }
  ```

- [ ] **Optimize page title**
  ```html
  <title>CyberKeys - Premium Custom Keyboards | Scroll to Assemble</title>
  ```

- [ ] **Add alt text** (for fallback images)

### 📱 PWA (Optional)

- [ ] **Add manifest.json**
- [ ] **Add service worker**
- [ ] **Add offline fallback**
- [ ] **Add app icons**

### 🚀 Deployment

- [ ] **Choose hosting platform**
  - [ ] Vercel (recommended for Vite)
  - [ ] Netlify
  - [ ] AWS S3 + CloudFront
  - [ ] Custom server

- [ ] **Configure build settings**
  ```bash
  # Build command
  npm run build
  
  # Output directory
  dist
  ```

- [ ] **Set up CDN** (for video)
  - Upload video to CDN
  - Update video src path
  - Enable CDN caching

- [ ] **Configure domain**
  - Point DNS to hosting
  - Set up SSL certificate
  - Test HTTPS

- [ ] **Deploy**
  ```bash
  # Example: Vercel
  npm install -g vercel
  vercel --prod
  
  # Example: Netlify
  npm install -g netlify-cli
  netlify deploy --prod
  ```

### ✅ Post-Deployment

- [ ] **Test production site**
  - [ ] All pages load
  - [ ] Video plays correctly
  - [ ] Audio works
  - [ ] No console errors
  - [ ] Performance acceptable

- [ ] **Test from different locations**
  - [ ] Different countries (if global)
  - [ ] Different ISPs
  - [ ] Different devices

- [ ] **Monitor performance**
  - [ ] Google PageSpeed Insights
  - [ ] WebPageTest
  - [ ] Lighthouse audit

- [ ] **Check analytics**
  - [ ] Tracking working
  - [ ] Events firing
  - [ ] No errors

- [ ] **Set up monitoring**
  - [ ] Uptime monitoring
  - [ ] Error tracking (Sentry)
  - [ ] Performance monitoring

### 📝 Documentation

- [ ] **Update README**
  - [ ] Production URL
  - [ ] Deployment instructions
  - [ ] Environment variables

- [ ] **Document known issues**
  - [ ] Browser limitations
  - [ ] Performance notes
  - [ ] Workarounds

- [ ] **Create runbook**
  - [ ] Deployment process
  - [ ] Rollback procedure
  - [ ] Emergency contacts

## Platform-Specific Checklists

### Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod

# Configure
# - Build Command: npm run build
# - Output Directory: dist
# - Install Command: npm install
```

- [ ] Set environment variables in dashboard
- [ ] Configure custom domain
- [ ] Enable analytics
- [ ] Set up preview deployments

### Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod

# Configure
# - Build Command: npm run build
# - Publish Directory: dist
```

- [ ] Add `_redirects` file for SPA routing
  ```
  /*    /index.html   200
  ```
- [ ] Configure custom domain
- [ ] Enable asset optimization
- [ ] Set up form handling (if needed)

### AWS S3 + CloudFront

- [ ] Create S3 bucket
- [ ] Enable static website hosting
- [ ] Upload build files
- [ ] Create CloudFront distribution
- [ ] Configure custom domain
- [ ] Set up SSL certificate (ACM)
- [ ] Configure cache behaviors
- [ ] Set up invalidation

## Performance Targets

### Desktop
- [ ] First Contentful Paint: < 1.5s
- [ ] Largest Contentful Paint: < 2.5s
- [ ] Time to Interactive: < 3.5s
- [ ] Cumulative Layout Shift: < 0.1
- [ ] Scroll FPS: 60fps

### Mobile
- [ ] First Contentful Paint: < 2.5s
- [ ] Largest Contentful Paint: < 4.0s
- [ ] Time to Interactive: < 5.0s
- [ ] Cumulative Layout Shift: < 0.1
- [ ] Scroll FPS: 30fps+

## Rollback Plan

If issues occur after deployment:

1. **Immediate rollback**
   ```bash
   # Vercel
   vercel rollback
   
   # Netlify
   netlify rollback
   ```

2. **Switch to old Hero component**
   ```typescript
   // In App.tsx
   import Hero from "./components/Hero";
   // import ScrollVideoHero from "./components/ScrollVideoHero";
   
   <Hero /> // Use old version
   ```

3. **Disable video**
   ```typescript
   // Quick fix: hide video, show fallback
   const [videoEnabled, setVideoEnabled] = useState(false);
   ```

## Support Contacts

- **Developer**: [Your contact]
- **DevOps**: [DevOps contact]
- **Hosting Support**: [Platform support]

## Final Checks

- [ ] All tests passing
- [ ] No console errors
- [ ] Performance acceptable
- [ ] Accessibility compliant
- [ ] Mobile working
- [ ] Analytics tracking
- [ ] Monitoring set up
- [ ] Documentation updated
- [ ] Team notified
- [ ] Rollback plan ready

---

## Quick Deploy Commands

```bash
# 1. Final build
npm run build

# 2. Test production build locally
npm run preview

# 3. Deploy to Vercel
vercel --prod

# 4. Monitor
# Check analytics dashboard
# Monitor error tracking
# Watch performance metrics
```

---

**Ready to deploy? Double-check this list and ship it! 🚀**
