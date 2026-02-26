import { useRef, useState, useCallback, useEffect } from "react";
import { motion } from "motion/react";
import { ChevronDown, Volume2, VolumeX } from "lucide-react";
import { useScrollVideo } from "../hooks/useScrollVideo";

export default function ScrollVideoHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showAudioPrompt, setShowAudioPrompt] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // Handle first interaction
  const handleInteraction = useCallback(() => {
    if (!hasInteracted) {
      setHasInteracted(true);
      setShowAudioPrompt(false);
      
      // Auto-enable audio on first scroll
      if (videoRef.current && !isAudioEnabled) {
        videoRef.current.muted = false;
        setIsAudioEnabled(true);
      }
    }
  }, [hasInteracted, isAudioEnabled]);

  // Use custom hook for video control
  const { videoReady, progress } = useScrollVideo({
    videoRef,
    containerRef,
    onInteraction: handleInteraction,
  });

  // Handle audio toggle
  const toggleAudio = () => {
    if (videoRef.current) {
      const newState = !isAudioEnabled;
      videoRef.current.muted = !newState;
      setIsAudioEnabled(newState);
      setHasInteracted(true);
      setShowAudioPrompt(false);
    }
  };

  // Handle video error
  const handleVideoError = () => {
    console.error("Video failed to load. Check the video file path and format.");
  };

  return (
    <>
      {/* Scroll-controlled video section */}
      <div 
        ref={containerRef}
        className="relative"
        style={{ height: "400vh" }} // Increased height for complete playback
      >
        {/* Fixed video container */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Video element */}
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            playsInline
            preload="auto"
            muted
            onError={handleVideoError}
            style={{ willChange: "auto" }}
          >
            <source src="/keyboard-assembly.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Cloudy dark overlay */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Gradient vignette */}
            <div className="absolute inset-0 bg-gradient-radial from-transparent via-cyber-dark/30 to-cyber-dark/80" />
            
            {/* Fog layers */}
            <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/fog1/1920/1080?blur=10')] opacity-5 mix-blend-overlay animate-fog" />
            <div 
              className="absolute inset-0 bg-[url('https://picsum.photos/seed/fog2/1920/1080?blur=10')] opacity-5 mix-blend-overlay animate-fog" 
              style={{ animationDelay: "10s", animationDuration: "25s" }}
            />
            
            {/* Subtle color grading */}
            <div className="absolute inset-0 bg-gradient-to-b from-cyber-blue/5 via-transparent to-cyber-purple/10 mix-blend-overlay" />
            
            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cyber-dark to-transparent" />
          </div>

          {/* Content overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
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

          {/* Audio control button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: videoReady ? 1 : 0 }}
            transition={{ delay: 1 }}
            onClick={toggleAudio}
            className="absolute top-24 right-6 z-20 p-3 rounded-full glass-panel border border-white/10 hover:border-cyber-blue/50 transition-all duration-300 group"
            aria-label={isAudioEnabled ? "Mute audio" : "Unmute audio"}
          >
            {isAudioEnabled ? (
              <Volume2 className="w-5 h-5 text-cyber-blue" />
            ) : (
              <VolumeX className="w-5 h-5 text-gray-400 group-hover:text-white" />
            )}
          </motion.button>

          {/* Progress indicator */}
          <div className="absolute bottom-20 left-6 right-6 z-20">
            <div className="max-w-xs">
              <div className="flex items-center justify-between mb-2 text-xs text-gray-500 font-mono">
                <span>Assembly Progress</span>
                <span>{Math.round(progress * 100)}%</span>
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyber-blue to-cyber-purple"
                  style={{ width: `${progress * 100}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
            </div>
          </div>

          {/* Audio prompt */}
          {showAudioPrompt && videoReady && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 1.5 }}
              className="absolute top-24 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-full glass-panel border border-cyber-blue/30 text-xs text-gray-400"
            >
              Scroll or click 🔊 to enable sound
            </motion.div>
          )}

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 z-10"
          >
            <span className="text-xs font-mono uppercase tracking-widest">
              {prefersReducedMotion ? "Reduced Motion Active" : "Scroll"}
            </span>
            {!prefersReducedMotion && (
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              >
                <ChevronDown size={20} />
              </motion.div>
            )}
          </motion.div>

          {/* Loading indicator */}
          {!videoReady && (
            <div className="absolute inset-0 flex items-center justify-center bg-cyber-dark z-30">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-cyber-blue/20 border-t-cyber-blue rounded-full animate-spin" />
                <p className="text-sm text-gray-400 font-mono">Loading experience...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
