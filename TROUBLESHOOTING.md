# Troubleshooting Guide - Scroll Video Hero

## Common Issues & Solutions

### 🎥 Video Issues

#### Video Not Loading / Black Screen

**Symptoms**: Black screen where video should be, loading spinner never disappears

**Possible Causes**:
1. Video file not in correct location
2. Video file corrupted
3. Incorrect video format
4. Browser doesn't support codec

**Solutions**:
```bash
# 1. Check video file exists
dir public\keyboard-assembly.mp4

# 2. Verify video path in component
# Should be: src="/keyboard-assembly.mp4"

# 3. Test video in browser directly
# Navigate to: http://localhost:3000/keyboard-assembly.mp4

# 4. Check video format
# Should be: MP4 (H.264 codec)
# Convert if needed using ffmpeg:
ffmpeg -i input.mp4 -c:v libx264 -c:a aac keyboard-assembly.mp4
```

**Check Browser Console**:
```javascript
// Look for errors like:
// "Failed to load resource: net::ERR_FILE_NOT_FOUND"
// "Video format or MIME type is not supported"
```

---

#### Video Plays But Doesn't Respond to Scroll

**Symptoms**: Video plays normally but doesn't scrub with scroll

**Possible Causes**:
1. Container height not set correctly
2. JavaScript error preventing scroll handler
3. Video metadata not loaded

**Solutions**:
```typescript
// 1. Check container height in ScrollVideoHero.tsx
style={{ height: "300vh" }} // Should be 300vh or higher

// 2. Check browser console for errors

// 3. Verify video metadata loaded
console.log(videoRef.current?.duration); // Should show number, not NaN
```

---

#### Video Jumps/Jitters During Scroll

**Symptoms**: Video playback is choppy or jumpy

**Possible Causes**:
1. Video file too large
2. Interpolation factor too high
3. CPU overload

**Solutions**:
```typescript
// 1. Compress video
// Target: < 10MB for smooth playback
ffmpeg -i input.mp4 -b:v 1M -c:a aac keyboard-assembly.mp4

// 2. Adjust interpolation in useScrollVideo.ts
video.currentTime = lerp(currentTime, targetTime, 0.05); // Lower = smoother

// 3. Increase threshold for updates
if (timeDiff > 0.033) { // Change from 0.016 to 0.033
    video.currentTime = lerp(currentTime, targetTime, 0.1);
}
```

---

### 🔊 Audio Issues

#### Audio Not Playing

**Symptoms**: Video plays but no sound

**Possible Causes**:
1. Video has no audio track
2. Browser audio blocked
3. User hasn't interacted yet
4. Audio muted in browser

**Solutions**:
```bash
# 1. Check if video has audio
ffmpeg -i keyboard-assembly.mp4
# Look for "Audio:" in output

# 2. Check browser audio settings
# - Unmute browser tab
# - Check system volume
# - Check browser permissions

# 3. Scroll or click audio button
# Audio requires user interaction

# 4. Check component state
console.log(videoRef.current?.muted); // Should be false after interaction
```

---

#### Audio Out of Sync

**Symptoms**: Audio doesn't match video frames

**Possible Causes**:
1. Video encoding issue
2. Browser audio buffering
3. Playback rate mismatch

**Solutions**:
```typescript
// 1. Re-encode video with audio sync
ffmpeg -i input.mp4 -async 1 keyboard-assembly.mp4

// 2. Force audio sync in component
useEffect(() => {
    if (videoRef.current) {
        videoRef.current.playbackRate = 1.0; // Ensure normal speed
    }
}, []);
```

---

#### Audio Crackles/Pops During Scrubbing

**Symptoms**: Audio makes popping sounds when scrolling

**Possible Causes**:
1. Normal behavior for audio scrubbing
2. Audio codec issue

**Solutions**:
```typescript
// This is expected behavior when scrubbing audio
// To minimize:

// 1. Use smoother interpolation
video.currentTime = lerp(currentTime, targetTime, 0.05);

// 2. Or disable audio during fast scrolling
if (Math.abs(scrollSpeed) > threshold) {
    video.muted = true;
} else {
    video.muted = false;
}
```

---

### 📱 Mobile Issues

#### Video Not Playing on iOS

**Symptoms**: Video doesn't play on iPhone/iPad

**Possible Causes**:
1. Missing playsInline attribute
2. iOS autoplay restrictions
3. Video format not supported

**Solutions**:
```typescript
// 1. Verify playsInline is set
<video
    playsInline  // Required for iOS
    preload="auto"
    muted
>

// 2. Ensure video is muted initially
// iOS requires muted for autoplay

// 3. Use H.264 codec (best iOS support)
ffmpeg -i input.mp4 -c:v libx264 -profile:v baseline keyboard-assembly.mp4
```

---

#### Scroll Performance Poor on Mobile

**Symptoms**: Laggy scrolling on mobile devices

**Possible Causes**:
1. Video resolution too high
2. Too many overlay effects
3. RAF not optimized

**Solutions**:
```typescript
// 1. Create mobile-optimized video
ffmpeg -i input.mp4 -vf scale=1280:720 -b:v 500k keyboard-assembly-mobile.mp4

// 2. Conditionally load video based on screen size
const videoSrc = window.innerWidth < 768 
    ? "/keyboard-assembly-mobile.mp4"
    : "/keyboard-assembly.mp4";

// 3. Reduce overlay effects on mobile
const isMobile = window.innerWidth < 768;
{!isMobile && <div className="fog-overlay" />}
```

---

### 🎨 Visual Issues

#### Overlay Too Dark/Light

**Symptoms**: Can't see video clearly or overlay not visible

**Solutions**:
```typescript
// Adjust overlay opacity in ScrollVideoHero.tsx

// Make overlay darker:
<div className="absolute inset-0 bg-gradient-radial from-transparent via-cyber-dark/50 to-cyber-dark/90" />

// Make overlay lighter:
<div className="absolute inset-0 bg-gradient-radial from-transparent via-cyber-dark/10 to-cyber-dark/40" />

// Adjust fog opacity:
opacity-5  // Change to opacity-3 (lighter) or opacity-10 (darker)
```

---

#### Progress Bar Not Updating

**Symptoms**: Progress bar stuck at 0% or not moving

**Possible Causes**:
1. Progress state not updating
2. Video duration not available
3. Scroll not detected

**Solutions**:
```typescript
// 1. Check progress value
console.log(progress); // Should change from 0 to 1 as you scroll

// 2. Check video duration
console.log(videoRef.current?.duration); // Should be a number

// 3. Verify scroll detection
window.addEventListener("scroll", () => {
    console.log("Scrolling detected");
});
```

---

### ⚡ Performance Issues

#### High CPU Usage

**Symptoms**: Browser becomes slow, fan spins up

**Possible Causes**:
1. Video resolution too high
2. Too many RAF calls
3. Memory leak

**Solutions**:
```typescript
// 1. Compress video
ffmpeg -i input.mp4 -b:v 1M keyboard-assembly.mp4

// 2. Throttle RAF calls more aggressively
let lastUpdate = 0;
const throttle = 16; // ms (60fps)

const updateVideo = (timestamp) => {
    if (timestamp - lastUpdate > throttle) {
        // Update video
        lastUpdate = timestamp;
    }
};

// 3. Check for memory leaks
// Ensure cleanup in useEffect returns
return () => {
    window.removeEventListener("scroll", handleScroll);
    if (rafId.current) cancelAnimationFrame(rafId.current);
};
```

---

#### Slow Initial Load

**Symptoms**: Page takes long to load

**Possible Causes**:
1. Video file too large
2. No preload optimization
3. Blocking resources

**Solutions**:
```bash
# 1. Compress video aggressively
ffmpeg -i input.mp4 -b:v 800k -c:a aac -b:a 128k keyboard-assembly.mp4

# 2. Use lazy loading
<video preload="metadata"> # Instead of "auto"

# 3. Add loading priority
<link rel="preload" href="/keyboard-assembly.mp4" as="video" type="video/mp4">
```

---

### 🔧 Development Issues

#### TypeScript Errors

**Symptoms**: Red squiggly lines in editor

**Solutions**:
```bash
# These are usually type declaration warnings
# They don't affect runtime

# To fix:
npm install --save-dev @types/react @types/react-dom

# Or ignore in tsconfig.json:
{
  "compilerOptions": {
    "skipLibCheck": true
  }
}
```

---

#### Hot Reload Not Working

**Symptoms**: Changes don't appear without full refresh

**Solutions**:
```bash
# 1. Restart dev server
npm run dev

# 2. Clear browser cache
# Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

# 3. Check Vite config
# Ensure HMR is enabled in vite.config.ts
```

---

## Debugging Tools

### Browser DevTools

```javascript
// In browser console:

// 1. Check video state
const video = document.querySelector('video');
console.log({
    duration: video.duration,
    currentTime: video.currentTime,
    muted: video.muted,
    paused: video.paused,
    readyState: video.readyState
});

// 2. Monitor scroll progress
window.addEventListener('scroll', () => {
    const container = document.querySelector('[style*="300vh"]');
    const rect = container.getBoundingClientRect();
    const progress = -rect.top / (container.offsetHeight - window.innerHeight);
    console.log('Progress:', progress);
});

// 3. Check RAF performance
let frameCount = 0;
setInterval(() => {
    console.log('FPS:', frameCount);
    frameCount = 0;
}, 1000);
requestAnimationFrame(function count() {
    frameCount++;
    requestAnimationFrame(count);
});
```

---

## Getting Help

If you're still experiencing issues:

1. **Check browser console** for error messages
2. **Test in different browser** to isolate browser-specific issues
3. **Verify video file** plays in VLC or other media player
4. **Check network tab** in DevTools for loading issues
5. **Review implementation** against ARCHITECTURE.md

### Useful Commands

```bash
# Check video info
ffmpeg -i keyboard-assembly.mp4

# Test video in browser
# Navigate to: http://localhost:3000/keyboard-assembly.mp4

# Check file size
dir public\keyboard-assembly.mp4

# Restart dev server
npm run dev
```

---

## Prevention Tips

1. **Always test video** in browser before deploying
2. **Compress videos** to < 10MB for web
3. **Use H.264 codec** for maximum compatibility
4. **Test on mobile** devices early
5. **Monitor performance** with DevTools
6. **Keep backups** of original video files
7. **Document changes** when customizing

---

## Quick Fixes Checklist

- [ ] Video file exists in `/public/keyboard-assembly.mp4`
- [ ] Video is MP4 format (H.264)
- [ ] Video has audio track
- [ ] Browser console shows no errors
- [ ] Scroll container has `height: 300vh`
- [ ] Video has `playsInline` attribute
- [ ] Video starts muted
- [ ] RAF cleanup in useEffect
- [ ] Tested in Chrome/Firefox/Safari
- [ ] Tested on mobile device

---

If all else fails, you can always switch back to the original Hero component by changing the import in `App.tsx`.
