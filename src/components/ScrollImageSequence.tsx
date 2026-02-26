import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ChevronDown, Volume2, VolumeX } from "lucide-react";

export default function ScrollImageSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  // State
  const [isReady, setIsReady] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showAudioPrompt, setShowAudioPrompt] = useState(true);
  const [displayProgress, setDisplayProgress] = useState(0);
  
  // Refs for animation
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const canvasCtxRef = useRef<CanvasRenderingContext2D | null>(null);
  const currentProgress = useRef(0);
  const targetProgress = useRef(0);
  const rafId = useRef<number>();
  
  const frameCount = 82;
  const audioDuration = 8;

  // Generate frame path
  const getFramePath = (index: number): string => {
    const paddedIndex = String(index).padStart(3, '0');
    return `/keyboard-assembly_${paddedIndex}.webp`;
  };

  // Preload and decode ALL images before starting
  useEffect(() => {
    const loadImages = async () => {
      const images: HTMLImageElement[] = [];
      
      for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.src = getFramePath(i);
        
        // Wait for image to load
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = reject;
        });
        
        // Decode image for instant rendering
        await img.decode();
        
        images.push(img);
        setLoadingProgress(Math.round(((i + 1) / frameCount) * 100));
      }
      
      imagesRef.current = images;
      setIsReady(true);
    };

    loadImages().catch(console.error);
  }, []);

  // Initialize canvas context once
  useEffect(() => {
    if (!isReady || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", {
      alpha: false,
      desynchronized: true,
      willReadFrequently: false
    });
    
    if (!ctx) return;
    
    canvasCtxRef.current = ctx;
    
    // Set canvas size
    const updateCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };
    
    updateCanvasSize();
    
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(updateCanvasSize, 150);
    };
    
    window.addEventListener("resize", handleResize);
    
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimeout);
    };
  }, [isReady]);

  // Render loop - runs continuously at 60fps
  useEffect(() => {
    if (!isReady) return;
    
    const render = () => {
      const ctx = canvasCtxRef.current;
      const canvas = canvasRef.current;
      
      if (!ctx || !canvas) {
        rafId.current = requestAnimationFrame(render);
        return;
      }
      
      // Smooth interpolation (lerp)
      const diff = targetProgress.current - currentProgress.current;
      if (Math.abs(diff) > 0.0001) {
        currentProgress.current += diff * 0.1; // Smooth factor
      } else {
        currentProgress.current = targetProgress.current;
      }
      
      // Map progress to frame index
      const frameIndex = Math.min(
        Math.round(currentProgress.current * (frameCount - 1)),
        frameCount - 1
      );
      
      const img = imagesRef.current[frameIndex];
      if (!img) {
        rafId.current = requestAnimationFrame(render);
        return;
      }
      
      // Calculate dimensions to cover viewport
      const canvasWidth = window.innerWidth;
      const canvasHeight = window.innerHeight;
      const scale = Math.max(
        canvasWidth / img.width,
        canvasHeight / img.height
      );
      
      const scaledWidth = img.width * scale;
      const scaledHeight = img.height * scale;
      const x = (canvasWidth - scaledWidth) / 2;
      const y = (canvasHeight - scaledHeight) / 2;
      
      // Draw frame (no clear needed with alpha: false)
      ctx.imageSmoothingEnabled = false; // Crisp rendering for performance
      ctx.drawImage(img, x, y, scaledWidth, scaledHeight);
      
      // Update display progress
      setDisplayProgress(currentProgress.current);
      
      // Continue loop
      rafId.current = requestAnimationFrame(render);
    };
    
    rafId.current = requestAnimationFrame(render);
    
    return () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [isReady, frameCount]);

  // Scroll handler - ONLY updates target progress with smoothing
  useEffect(() => {
    if (!isReady) return;
    
    let ticking = false;
    let smoothedProgress = 0;
    
    const updateProgress = () => {
      const container = containerRef.current;
      if (!container) return;
      
      const rect = container.getBoundingClientRect();
      const scrollHeight = container.offsetHeight - window.innerHeight;
      const scrolled = Math.max(0, -rect.top);
      
      // Calculate raw progress (0 to 1)
      const rawProgress = Math.max(0, Math.min(1, scrolled / scrollHeight));
      
      // Smooth the scroll input to eliminate mouse wheel noise
      smoothedProgress += (rawProgress - smoothedProgress) * 0.3;
      
      // Update target (render loop will smooth it further)
      targetProgress.current = smoothedProgress;
      
      // Sync audio with raw progress (not smoothed) for better sync
      if (audioRef.current && isAudioEnabled) {
        const targetTime = rawProgress * audioDuration;
        const currentTime = audioRef.current.currentTime;
        
        // Only update if difference is significant to avoid audio glitches
        if (Math.abs(targetTime - currentTime) > 0.05) {
          audioRef.current.currentTime = targetTime;
        }
      }
      
      // Handle first interaction
      if (scrolled > 10 && !hasInteracted) {
        setHasInteracted(true);
        setShowAudioPrompt(false);
        if (audioRef.current) {
          audioRef.current.muted = false;
          setIsAudioEnabled(true);
        }
      }
      
      ticking = false;
    };
    
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateProgress);
      }
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    updateProgress(); // Initial call
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isReady, isAudioEnabled, hasInteracted, audioDuration]);

  // Toggle audio
  const toggleAudio = () => {
    if (audioRef.current) {
      const newState = !isAudioEnabled;
      audioRef.current.muted = !newState;
      setIsAudioEnabled(newState);
      setHasInteracted(true);
      setShowAudioPrompt(false);
      
      // Log for debugging
      console.log('Audio toggled:', newState ? 'ON' : 'OFF');
      console.log('Audio duration:', audioRef.current.duration);
      console.log('Audio ready state:', audioRef.current.readyState);
    }
  };

  const currentFrame = Math.round(displayProgress * (frameCount - 1));

  return (
    <>
      <div
        ref={containerRef}
        className="relative"
        style={{ height: "600vh" }}
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-cyber-dark">
          {/* Canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            style={{
              imageRendering: "crisp-edges",
              transform: "translate3d(0,0,0)",
              willChange: "contents"
            }}
          />

          {/* Audio */}
          <audio 
            ref={audioRef} 
            src="/keyboard-assembly.mp3" 
            preload="auto" 
            muted
            onLoadedData={() => console.log('Audio loaded successfully')}
            onError={(e) => console.error('Audio error:', e)}
          />

          {/* Overlays */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-radial from-transparent via-cyber-dark/20 to-cyber-dark/60" />
            <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/fog1/1920/1080?blur=10')] opacity-3 mix-blend-overlay animate-fog" />
            <div className="absolute inset-0 bg-gradient-to-b from-cyber-blue/3 via-transparent to-cyber-purple/5 mix-blend-overlay" />
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cyber-dark to-transparent" />
          </div>

          {/* Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isReady ? 1 : 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-cyber-blue/30 mb-8">
                <span className="w-2 h-2 rounded-full bg-cyber-blue animate-pulse" />
                <span className="text-xs font-mono text-cyber-blue tracking-widest uppercase">
                  Scroll to Assemble
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter mb-6">
                CRAFT YOUR
                <br />
                <span className="text-gradient">MASTERPIECE</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light">
                Watch precision engineering come to life. Scroll to experience the assembly.
              </p>
            </motion.div>
          </div>

          {/* Audio button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: isReady ? 1 : 0 }}
            transition={{ delay: 1 }}
            onClick={toggleAudio}
            className="absolute top-24 right-6 z-20 p-3 rounded-full glass-panel border border-white/10 hover:border-cyber-blue/50 transition-all duration-300 group pointer-events-auto"
            aria-label={isAudioEnabled ? "Mute audio" : "Unmute audio"}
          >
            {isAudioEnabled ? (
              <Volume2 className="w-5 h-5 text-cyber-blue" />
            ) : (
              <VolumeX className="w-5 h-5 text-gray-400 group-hover:text-white" />
            )}
          </motion.button>

          {/* Progress */}
          <div className="absolute bottom-20 left-6 right-6 z-20 pointer-events-none">
            <div className="max-w-xs">
              <div className="flex items-center justify-between mb-2 text-xs text-gray-500 font-mono">
                <span>Assembly Progress</span>
                <span>{Math.round(displayProgress * 100)}%</span>
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyber-blue to-cyber-purple transition-all duration-100"
                  style={{ width: `${displayProgress * 100}%` }}
                />
              </div>
              <div className="mt-2 text-xs text-gray-600 font-mono">
                Frame {currentFrame + 1} / {frameCount}
              </div>
            </div>
          </div>

          {/* Audio prompt */}
          {showAudioPrompt && isReady && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 1.5 }}
              className="absolute top-24 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-full glass-panel border border-cyber-blue/30 text-xs text-gray-400 pointer-events-none"
            >
              Scroll or click 🔊 to enable sound
            </motion.div>
          )}

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isReady ? 1 : 0 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 z-10 pointer-events-none"
          >
            <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <ChevronDown size={20} />
            </motion.div>
          </motion.div>

          {/* Loading */}
          {!isReady && (
            <div className="absolute inset-0 flex items-center justify-center bg-cyber-dark z-30">
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 border-4 border-cyber-blue/20 border-t-cyber-blue rounded-full animate-spin" />
                <p className="text-sm text-gray-400 font-mono">
                  Preparing frames...
                </p>
                <div className="w-64 h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyber-blue to-cyber-purple transition-all duration-300"
                    style={{ width: `${loadingProgress}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 font-mono">
                  {loadingProgress}% - Decoding images for smooth playback
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
