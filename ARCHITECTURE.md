# Architecture Overview - Scroll Video Hero

## Component Hierarchy

```
App.tsx
└── ScrollVideoHero.tsx
    ├── useScrollVideo (custom hook)
    ├── Video Element
    ├── Overlay Effects
    ├── Content Layer
    ├── Audio Controls
    ├── Progress Indicator
    └── Loading State
```

## Data Flow

```
User Scrolls
    ↓
Window Scroll Event (passive listener)
    ↓
RequestAnimationFrame (RAF)
    ↓
useScrollVideo Hook
    ↓
Calculate Scroll Progress (0-1)
    ↓
Apply Easing (easeInOutCubic)
    ↓
Interpolate (lerp for smoothness)
    ↓
Update video.currentTime
    ↓
Video Frame Updates
    ↓
Audio Syncs Automatically
```

## State Management

### ScrollVideoHero Component State
```typescript
- videoRef: RefObject<HTMLVideoElement>        // Video element reference
- containerRef: RefObject<HTMLDivElement>      // Container reference
- isAudioEnabled: boolean                      // Audio mute state
- hasInteracted: boolean                       // User interaction flag
- showAudioPrompt: boolean                     // Show audio hint
- prefersReducedMotion: boolean                // Accessibility preference
```

### useScrollVideo Hook State
```typescript
- videoReady: boolean                          // Video loaded and ready
- progress: number (0-1)                       // Scroll progress
- rafId: RefObject<number>                     // Animation frame ID
```

## Scroll Calculation Logic

```
1. Get container position:
   rect = container.getBoundingClientRect()
   
2. Calculate scroll distance:
   scrollHeight = containerHeight - viewportHeight
   scrolled = -rect.top
   
3. Calculate progress:
   rawProgress = scrolled / scrollHeight
   clampedProgress = clamp(rawProgress, 0, 1)
   
4. Apply easing:
   easedProgress = easeInOutCubic(clampedProgress)
   
5. Map to video time:
   targetTime = easedProgress × videoDuration
   
6. Smooth interpolation:
   if (timeDiff > 0.1):
       video.currentTime = targetTime  // Jump
   else if (timeDiff > 0.016):
       video.currentTime = lerp(current, target, 0.1)  // Smooth
```

## Easing Function

```typescript
easeInOutCubic(t):
    if t < 0.5:
        return 4 × t³
    else:
        return 1 - (-2t + 2)³ / 2
```

**Effect**: Slow start → Fast middle → Slow end (cinematic feel)

## Performance Optimizations

### 1. RequestAnimationFrame Throttling
```typescript
let rafId;
const handleScroll = () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(updateVideo);
};
```
**Benefit**: Limits updates to 60fps, prevents excessive calculations

### 2. Passive Scroll Listeners
```typescript
window.addEventListener("scroll", handleScroll, { passive: true });
```
**Benefit**: Doesn't block scrolling, improves responsiveness

### 3. Smooth Interpolation (Lerp)
```typescript
lerp(start, end, factor) = start + (end - start) × factor
```
**Benefit**: Reduces jitter, creates smooth transitions

### 4. Conditional Updates
```typescript
if (timeDiff > 0.016) {  // Only update if > 1 frame
    video.currentTime = newTime;
}
```
**Benefit**: Avoids unnecessary updates, saves CPU

## Audio Synchronization

```
Browser Autoplay Policy
    ↓
Video starts MUTED
    ↓
User Scrolls or Clicks Audio Button
    ↓
hasInteracted = true
    ↓
video.muted = false
    ↓
Audio plays synced with video.currentTime
    ↓
Scrubbing automatically adjusts audio
```

## Layout Structure

```
Container (300vh height)
    ↓
Sticky Wrapper (100vh, position: sticky)
    ↓
    ├── Video Element (object-cover, full screen)
    ├── Overlay Layer (fog, gradients, vignette)
    ├── Content Layer (title, description)
    ├── Audio Button (top-right)
    ├── Progress Bar (bottom-left)
    ├── Audio Prompt (top-center)
    ├── Scroll Indicator (bottom-center)
    └── Loading State (full screen overlay)
```

## CSS Layers (z-index)

```
z-30: Loading State (highest)
z-20: Audio Button, Progress Bar, Audio Prompt
z-10: Content Layer, Scroll Indicator
z-0:  Video Element, Overlay Effects (lowest)
```

## Responsive Behavior

### Desktop (≥768px)
- Large text (text-7xl to text-8xl)
- Full progress bar visible
- All controls visible

### Mobile (<768px)
- Smaller text (text-5xl)
- Compact progress bar
- Touch-optimized controls
- playsInline attribute for iOS

## Accessibility Features

### 1. Reduced Motion Support
```typescript
const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
if (mediaQuery.matches) {
    // Disable animations
    // Show "Reduced Motion Active" message
}
```

### 2. ARIA Labels
```typescript
<button aria-label={isAudioEnabled ? "Mute audio" : "Unmute audio"}>
```

### 3. Keyboard Navigation
- Audio button is focusable
- Scroll indicator provides context

### 4. Visual Feedback
- Audio button changes color when active
- Progress bar shows completion
- Loading state prevents confusion

## Error Handling

```
Video Load Error
    ↓
onError event fires
    ↓
Console error logged
    ↓
User sees loading state
    ↓
(Fallback: Could add static image)
```

## Browser Compatibility Strategy

### Video Format
- Primary: MP4 (H.264) - Universal support
- Fallback: Could add WebM for better compression

### Audio Policy
- Muted by default (all browsers)
- User interaction required (policy compliant)

### Scroll Behavior
- Passive listeners (modern browsers)
- RAF throttling (all browsers)

## File Dependencies

```
ScrollVideoHero.tsx
    ├── react (hooks)
    ├── motion/react (animations)
    ├── lucide-react (icons)
    └── useScrollVideo.ts
            └── react (hooks)

index.css
    └── Tailwind CSS (utilities)

public/keyboard-assembly.mp4
    └── Video asset
```

## Key Metrics

- **Component Size**: ~210 lines
- **Hook Size**: ~95 lines
- **Total Code**: ~305 lines
- **Dependencies**: 3 (react, motion, lucide-react)
- **Performance**: 60fps scroll handling
- **Video Size**: ~5.3MB (can be optimized)

## Future Enhancements

1. **WebM Fallback**: Add WebM source for better compression
2. **Quality Selection**: Allow user to choose video quality
3. **Preload Optimization**: Lazy load video on viewport entry
4. **Touch Gestures**: Add swipe controls for mobile
5. **Keyboard Shortcuts**: Space to play/pause, M to mute
6. **Analytics**: Track scroll depth and engagement
7. **A/B Testing**: Test different easing functions
8. **Compression**: Optimize video file size

---

This architecture provides a solid foundation for a premium scroll-controlled video experience while maintaining performance, accessibility, and browser compatibility.
