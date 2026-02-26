# Image Optimization Guide

## Current Issue
Your 82 PNG images total ~49MB, which causes:
- Slow loading times
- Stuttering during scroll
- High memory usage
- Poor mobile performance

## Solution: Compress to WebP

WebP format will reduce your images by 70-80%, resulting in ~10-12MB total.

---

## Option 1: Automatic Compression (Recommended)

### Step 1: Install Sharp
```bash
npm install sharp
```

### Step 2: Run Compression Script
```bash
node compress-images.js
```

This will:
- Convert all PNGs to WebP
- Reduce size by ~70-80%
- Save to `public/frames-optimized/`
- Show compression statistics

### Step 3: Replace Old Images
```bash
# Move compressed images
move public\frames-optimized\*.webp public\

# Delete old PNGs (backup first!)
del public\keyboard-assembly_*.png

# Delete temp folder
rmdir public\frames-optimized
```

### Step 4: Update Component
The component will automatically work with .webp files once you update the path:

In `src/components/ScrollImageSequence.tsx`, change:
```typescript
return `/keyboard-assembly_${paddedIndex}.png`;
```
to:
```typescript
return `/keyboard-assembly_${paddedIndex}.webp`;
```

---

## Option 2: Online Compression

If you don't want to install dependencies:

1. **Visit**: https://squoosh.app/ or https://tinypng.com/
2. **Upload** your PNG images
3. **Convert** to WebP (85% quality)
4. **Download** compressed images
5. **Replace** old files in `public/`

---

## Option 3: Use Existing Video

Since you already have `keyboard-assembly.mp4`, you could:
- Keep using the video approach
- Extract fewer frames (e.g., every 2nd frame = 41 frames)
- This would be ~25MB instead of 49MB

---

## Expected Results After Compression

### Before (PNG):
- Total size: ~49MB
- Load time: 5-10 seconds
- Memory: ~200MB
- Performance: Stuttering

### After (WebP):
- Total size: ~10-12MB
- Load time: 1-2 seconds
- Memory: ~50MB
- Performance: Smooth

---

## Quick Fix (Without Compression)

I've already optimized the code to:
1. ✅ Load first 10 frames immediately
2. ✅ Faster interpolation (0.35 instead of 0.2)
3. ✅ Larger batch loading (20 instead of 10)
4. ✅ GPU acceleration on canvas

**Refresh your browser** to see these improvements!

---

## Recommended: Compress Your Images

For the best experience, compress to WebP:

```bash
npm install sharp
node compress-images.js
```

This will give you:
- 🚀 5x faster loading
- ✨ Perfectly smooth scrolling
- 📱 Better mobile performance
- 💾 Less bandwidth usage

---

## Alternative: Reduce Frame Count

If compression isn't an option, reduce frames:

1. Keep every 2nd frame (41 frames instead of 82)
2. Update `frameCount` in component to 41
3. This halves the file size

---

Choose the option that works best for you! The compression script is the easiest and most effective solution.
