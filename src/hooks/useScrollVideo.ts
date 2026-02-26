import { useEffect, useRef, useState, RefObject } from "react";

interface UseScrollVideoOptions {
  videoRef: RefObject<HTMLVideoElement>;
  containerRef: RefObject<HTMLDivElement>;
  onInteraction?: () => void;
}

export function useScrollVideo({ 
  videoRef, 
  containerRef, 
  onInteraction 
}: UseScrollVideoOptions) {
  const [videoReady, setVideoReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const lastScrollY = useRef<number>(0);
  const targetTime = useRef<number>(0);
  const animationFrameId = useRef<number>();

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    
    if (!video || !container) return;

    // Handle video ready state
    const handleLoadedMetadata = () => {
      setVideoReady(true);
      video.pause();
    };

    const handleCanPlay = () => {
      setVideoReady(true);
    };

    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("canplay", handleCanPlay);

    // Smooth animation loop
    const animate = () => {
      if (!videoReady || !video.duration) {
        animationFrameId.current = requestAnimationFrame(animate);
        return;
      }

      // Smoothly interpolate current time towards target
      const diff = targetTime.current - video.currentTime;
      if (Math.abs(diff) > 0.01) {
        video.currentTime += diff * 0.15; // Smooth interpolation factor
      }

      animationFrameId.current = requestAnimationFrame(animate);
    };

    // Start animation loop
    animationFrameId.current = requestAnimationFrame(animate);

    // Scroll handler - updates target time
    const handleScroll = () => {
      if (!videoReady || !video.duration) return;

      const rect = container.getBoundingClientRect();
      const scrollHeight = container.offsetHeight - window.innerHeight;
      const scrolled = Math.max(0, -rect.top);
      
      // Calculate scroll progress (0 to 1)
      const rawProgress = Math.max(0, Math.min(1, scrolled / scrollHeight));
      setProgress(rawProgress);
      
      // Update target time based on scroll position
      targetTime.current = rawProgress * video.duration;

      // Trigger interaction callback
      if (scrolled > 10 && onInteraction) {
        onInteraction();
      }

      lastScrollY.current = scrolled;
    };

    // Initial update
    handleScroll();

    // Add scroll listener
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("canplay", handleCanPlay);
      
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [videoReady, videoRef, containerRef, onInteraction]);

  return { videoReady, progress };
}
