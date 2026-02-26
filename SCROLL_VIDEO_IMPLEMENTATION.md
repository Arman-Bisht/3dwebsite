# Scroll-Controlled Video Hero Implementation

## Overview
Premium Apple-style scroll animation where a keyboard assembly video plays forward/backward based on scroll position, with synchronized audio.

## Features Implemented

### 🎬 Video Behavior
- ✅ Video pinned to viewport while scrolling
- ✅ Scroll down = video plays forward
- ✅ Scroll up = video plays backward
- ✅ Smooth frame-accurate scrubbing
- ✅ Video pauses at final frame when scroll ends
- ✅ Easing applied for cinematic feel (easeInOutCubic)

### 🔊 Audio Behavior
- ✅ Muted by default (browser autoplay policy)
- ✅ Auto-unmutes after first scroll interaction
- ✅ Audio synced with video playback
- ✅ Manual toggle button with visual feedback
- ✅ Audio scrubs with video (no independent looping)

### 🧭 Layout
- ✅ Full-screen video section (100vh)
- ✅ Fixed/pinned video during scroll animation
- ✅ Extended scroll height (300vh) for smooth control
- ✅ Normal page scrolling resumes after animation

### 🎨 Styling (Cloudy Dark Theme)
- ✅ Deep dark gradient background
- ✅ Soft fog/cloud overlay with animation
- ✅ Radial gradient vignette
- ✅ Color grading (cyan/purple tones)
- ✅ Smooth fade transitions
- ✅ No visible video controls
- ✅ Cinematic premium look

### ⚙️ Technical Implementation
- ✅ MP4 video support (H.264)
- ✅ Scroll position controls video.currentTime
- ✅ Smooth interpolation (lerp) to avoid jitter
- ✅ RequestAnimationFrame for performance
- ✅ Handles video metadata loading states
- ✅ Mobile-compatible (playsInline)

### 🧠 UX Enhancements
- ✅ Subtle easing for playback (cubic easing)
- ✅ Progress indicator showing assembly completion
- ✅ Audio prompt notification
- ✅ Loading state with spinner
- ✅ Scroll indicator with animation
- ✅ Responsive across screen sizes
- ✅ Optimized performance with RAF throttling

## File Structure

```
src/
├── components/
│   └── ScrollVideoHero.tsx    # Main scroll video component
├── hooks/
│   └── useScrollVideo.ts      # Custom hook for video control
└── index.css                  # Updated with radial gradient utility

public/
└── keyboard-assembly.mp4      # Your keyboard assembly video
```

## How It Works

1. **Container Height**: The component creates a 300vh tall container to provide scroll space
2. **Sticky Video**: Video is positioned sticky at the top, staying fixed during scroll
3. **Scroll Mapping**: Scroll position (0-100%) maps to video time (0-duration)
4. **Easing**: Cubic easing applied for smooth, cinematic playback
5. **Audio Sync**: Audio enabled after first interaction, stays synced with video
6. **RAF Optimization**: RequestAnimationFrame ensures smooth 60fps updates

## Usage

The component is already integrated into your app. Simply scroll to see the keyboard assembly animation!

### Manual Audio Control
Click the speaker icon in the top-right to toggle audio on/off.

### Progress Tracking
Watch the progress bar at the bottom-left to see assembly completion percentage.

## Browser Compatibility

- ✅ Chrome/Edge (Chromium)
- ✅ Firefox
- ✅ Safari (iOS/macOS)
- ✅ Mobile browsers (with playsInline)

## Performance Notes

- Video preloads automatically for smooth playback
- RAF throttling prevents excessive calculations
- Smooth interpolation reduces jank
- Passive scroll listeners for better performance

## Customization

### Adjust Scroll Duration
Change the container height in `ScrollVideoHero.tsx`:
```tsx
style={{ height: "300vh" }} // Increase for slower, decrease for faster
```

### Modify Easing
Edit the easing function in `useScrollVideo.ts`:
```tsx
const easeInOutCubic = (t: number): number => {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
```

### Change Overlay Effects
Adjust fog layers and gradients in the overlay section of `ScrollVideoHero.tsx`.

## Troubleshooting

### Video Not Playing
- Ensure video file is in `/public/keyboard-assembly.mp4`
- Check browser console for loading errors
- Verify video codec is H.264 (MP4)

### Audio Not Working
- Scroll or click the audio button to enable
- Check browser audio permissions
- Ensure video has an audio track

### Jittery Playback
- Increase interpolation factor in `useScrollVideo.ts`
- Reduce scroll speed
- Check video file quality/encoding

## Next Steps

To further enhance:
- Add WebM fallback for better compression
- Implement video quality selection
- Add keyboard shortcuts for audio control
- Create mobile-optimized version with touch gestures
