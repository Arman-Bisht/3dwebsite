# CyberKeys - Premium Keyboard Website

A premium, cyber-minimalist keyboard website featuring an innovative scroll-controlled video hero section.

## ✨ Features

### 🎬 Scroll-Controlled Video Hero
- **Interactive Assembly Animation**: Watch a keyboard assemble/disassemble as you scroll
- **Synchronized Audio**: Sound plays in sync with video scrubbing
- **Cinematic Experience**: Smooth easing and interpolation for premium feel
- **Progress Tracking**: Visual indicator showing assembly completion
- **Responsive Design**: Optimized for desktop and mobile devices

### 🎨 Design
- Cyber-minimalist aesthetic
- Dark theme with cyan/purple accents
- Glass-morphism effects
- Animated fog overlays
- RGB color shifting

### 📱 Sections
- **Hero**: Scroll-controlled video showcase
- **Features**: Product highlights
- **Builder**: Customization options
- **RGB Showcase**: Lighting effects
- **Testimonials**: Customer reviews
- **Gallery**: Product images
- **Footer**: Contact and links

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:3000
```

### Build for Production

```bash
# Create optimized build
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
CyberKeys/
├── public/
│   └── keyboard-assembly.mp4    # Hero video
├── src/
│   ├── components/
│   │   ├── ScrollVideoHero.tsx  # Main hero component
│   │   ├── Navbar.tsx
│   │   ├── Features.tsx
│   │   ├── Builder.tsx
│   │   ├── RGBShowcase.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Gallery.tsx
│   │   └── Footer.tsx
│   ├── hooks/
│   │   └── useScrollVideo.ts    # Scroll-video sync hook
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## 🎥 Scroll Video Hero

The hero section features a premium scroll-controlled video experience:

### How It Works
1. Video is pinned to the viewport
2. Scrolling down plays video forward
3. Scrolling up plays video backward
4. Audio syncs automatically with playback
5. Progress bar shows completion percentage

### Customization

#### Change Scroll Speed
```typescript
// In ScrollVideoHero.tsx
style={{ height: "300vh" }} // Higher = slower, Lower = faster
```

#### Adjust Video Path
```typescript
<source src="/your-video.mp4" type="video/mp4" />
```

#### Modify Overlay Effects
```typescript
// Adjust fog opacity
opacity-5 // Change to opacity-3 (lighter) or opacity-10 (darker)
```

## 📚 Documentation

- **[QUICK_START.md](QUICK_START.md)** - Get started quickly
- **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** - Feature overview
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - Technical architecture
- **[SCROLL_VIDEO_IMPLEMENTATION.md](SCROLL_VIDEO_IMPLEMENTATION.md)** - Detailed implementation guide
- **[BEFORE_AFTER.md](BEFORE_AFTER.md)** - Comparison with previous version
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Common issues and solutions

## 🛠️ Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS 4** - Styling
- **Motion (Framer Motion)** - Animations
- **Lucide React** - Icons

## 🎯 Key Features

### Performance
- 60fps scroll handling with RAF optimization
- Smooth interpolation to prevent jitter
- Passive scroll listeners
- Optimized video playback

### Accessibility
- Reduced motion support
- ARIA labels
- Keyboard navigation
- Audio controls

### Browser Support
- ✅ Chrome/Edge (Chromium)
- ✅ Firefox
- ✅ Safari (iOS/macOS)
- ✅ Mobile browsers

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run TypeScript checks
npm run clean    # Clean build directory
```

### Environment Variables

Create a `.env` file (see `.env.example`):

```env
# Add your environment variables here
```

## 📝 Customization Guide

### Video Requirements
- **Format**: MP4 (H.264 codec)
- **Size**: < 10MB recommended
- **Resolution**: 1920x1080 or lower
- **Audio**: AAC codec
- **Duration**: 10-30 seconds ideal

### Compress Video
```bash
ffmpeg -i input.mp4 -b:v 1M -c:a aac keyboard-assembly.mp4
```

### Theme Colors
Edit `src/index.css`:
```css
--color-cyber-blue: #00d2ff;
--color-cyber-cyan: #00ffcc;
--color-cyber-purple: #b026ff;
```

## 🐛 Troubleshooting

### Video Not Loading
1. Check file exists: `public/keyboard-assembly.mp4`
2. Verify video format is MP4 (H.264)
3. Check browser console for errors

### Audio Not Playing
1. Scroll or click audio button (user interaction required)
2. Check browser audio isn't muted
3. Verify video has audio track

### Performance Issues
1. Compress video to < 10MB
2. Test in different browser
3. Check CPU usage in DevTools

See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for detailed solutions.

## 📄 License

This project is private and proprietary.

## 🤝 Contributing

This is a private project. For questions or issues, contact the development team.

## 📧 Contact

For support or inquiries, please reach out to the project maintainers.

---

## 🎉 What's New

### v2.0 - Scroll Video Hero
- ✨ Added scroll-controlled video hero section
- 🔊 Synchronized audio playback
- 📊 Progress tracking indicator
- ♿ Accessibility improvements
- 📱 Mobile optimization
- 🎨 Enhanced visual effects

### v1.0 - Initial Release
- 🎨 Cyber-minimalist design
- 📱 Responsive layout
- ✨ Animated components
- 🖼️ Product gallery

---

**Built with ❤️ for keyboard enthusiasts**
