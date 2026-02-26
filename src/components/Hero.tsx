import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,210,255,0.15)_0%,rgba(5,7,10,1)_70%)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-blue/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-purple/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
        
        {/* Fog Overlay */}
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/fog/1920/1080?blur=10')] opacity-10 mix-blend-overlay animate-fog" referrerPolicy="no-referrer" />
        
        {/* Particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-cyber-blue/30 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-cyber-blue animate-pulse" />
          <span className="text-xs font-mono text-cyber-blue tracking-widest uppercase">The Future of Typing</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter mb-6"
        >
          ASSEMBLE <br className="hidden md:block" />
          <span className="text-gradient">PERFECTION.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12 font-light"
        >
          Experience the ultimate fusion of cyber-minimalist design and uncompromising performance. Build the keyboard that redefines your reality.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <button className="rgb-border px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold tracking-wide transition-all duration-300 shadow-[0_0_30px_rgba(0,210,255,0.2)] hover:shadow-[0_0_50px_rgba(0,210,255,0.4)]">
            Start Building
          </button>
          <button className="px-8 py-4 rounded-full glass-panel text-gray-300 hover:text-white transition-all duration-300 flex items-center justify-center gap-2">
            Watch Trailer
          </button>
        </motion.div>

        {/* Floating Keyboard Image */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
          className="mt-20 relative w-full max-w-4xl mx-auto animate-float"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark via-transparent to-transparent z-10" />
          <img 
            src="https://picsum.photos/seed/keyboard/1200/600" 
            alt="Futuristic Keyboard" 
            className="w-full h-auto rounded-2xl object-cover glass-panel opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          {/* Glowing accents on keyboard */}
          <div className="absolute top-1/2 left-1/4 w-4 h-4 rounded-full bg-cyber-blue shadow-[0_0_20px_rgba(0,210,255,1)] animate-pulse" />
          <div className="absolute top-1/3 right-1/3 w-4 h-4 rounded-full bg-cyber-purple shadow-[0_0_20px_rgba(176,38,255,1)] animate-pulse" style={{ animationDelay: "1s" }} />
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
        >
          <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ChevronDown size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
