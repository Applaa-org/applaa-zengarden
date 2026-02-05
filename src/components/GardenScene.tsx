import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Wind, Sparkles, Leaf, Music, BellRing } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function GardenScene() {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [activeElement, setActiveElement] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const clickChimeRef = useRef<HTMLAudioElement | null>(null);

  // Handle audio playback and volume ramping
  const toggleAudio = () => {
    if (audioRef.current && clickChimeRef.current) {
      if (isAudioPlaying) {
        // Fade out background audio
        const fadeOut = setInterval(() => {
          if (audioRef.current && audioRef.current.volume > 0.05) {
            audioRef.current.volume -= 0.05;
          } else {
            if (audioRef.current) {
              audioRef.current.pause();
              audioRef.current.volume = 1;
            }
            clearInterval(fadeOut);
            setIsAudioPlaying(false);
          }
        }, 50);
      } else {
        // 1. Play the "Instant Chime" for immediate feedback
        clickChimeRef.current.currentTime = 0;
        clickChimeRef.current.play().catch(e => console.log("Instant chime blocked", e));

        // 2. Start background audio with fade-in
        audioRef.current.volume = 0;
        audioRef.current.play().catch(e => console.log("Background audio blocked", e));
        setIsAudioPlaying(true);
        
        const fadeIn = setInterval(() => {
          if (audioRef.current && audioRef.current.volume < 0.95) {
            audioRef.current.volume += 0.05;
          } else {
            if (audioRef.current) audioRef.current.volume = 1;
            clearInterval(fadeIn);
          }
        }, 50);
      }
    }
  };

  return (
    <div className="relative w-full h-[600px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/50 bg-gradient-to-b from-sky-100 to-emerald-50">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-200 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-200 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Main Visuals */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="relative w-full h-full flex items-center justify-center"
        >
          {/* Central Tree Placeholder */}
          <div className="relative">
            <motion.div
              animate={{ 
                rotate: isAudioPlaying ? [0, 2, -2, 0] : [0, 1, -1, 0],
                scale: isAudioPlaying ? [1, 1.05, 1] : [1, 1.02, 1]
              }}
              transition={{ 
                duration: isAudioPlaying ? 4 : 10, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className={cn(
                "w-64 h-64 md:w-96 md:h-96 rounded-full flex items-center justify-center backdrop-blur-sm border transition-all duration-1000",
                isAudioPlaying ? "bg-emerald-400/20 border-emerald-400 shadow-[0_0_50px_rgba(52,211,153,0.3)]" : "bg-emerald-800/10 border-emerald-200"
              )}
            >
              <Leaf className={cn(
                "w-32 h-32 transition-colors duration-1000",
                isAudioPlaying ? "text-emerald-500" : "text-emerald-600 opacity-40"
              )} />
              
              {isAudioPlaying && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute -top-8 -right-8"
                >
                  <div className="relative">
                    <Music className="w-12 h-12 text-emerald-400 animate-bounce" />
                    <motion.div 
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-emerald-400 rounded-full blur-xl -z-10"
                    />
                  </div>
                </motion.div>
              )}
            </motion.div>
            
            {/* Floating Particles */}
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className={cn(
                  "absolute w-2 h-2 rounded-full",
                  isAudioPlaying ? "bg-emerald-300" : "bg-emerald-400"
                )}
                animate={{
                  x: [Math.random() * 500 - 250, Math.random() * 400 - 200],
                  y: [Math.random() * 500 - 250, Math.random() * 400 - 200],
                  opacity: [0, isAudioPlaying ? 0.8 : 0.4, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: (isAudioPlaying ? 3 : 6) + Math.random() * 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Controls Overlay */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-4">
        <Button
          variant="outline"
          size="lg"
          onClick={toggleAudio}
          className={cn(
            "bg-white/90 backdrop-blur-md border-emerald-100 hover:bg-emerald-50 text-emerald-800 rounded-full px-8 h-14 shadow-lg transition-all hover:scale-105 active:scale-95",
            isAudioPlaying && "border-emerald-500 ring-4 ring-emerald-100"
          )}
        >
          {isAudioPlaying ? (
            <><Volume2 className="mr-2 h-5 w-5 text-emerald-600" /> Mute Chimes</>
          ) : (
            <><BellRing className="mr-2 h-5 w-5 text-emerald-500 animate-pulse" /> Play Chimes</>
          )}
        </Button>
        
        <Button
          variant="outline"
          size="icon"
          className="bg-white/90 backdrop-blur-md border-emerald-100 hover:bg-emerald-50 text-emerald-800 rounded-full w-14 h-14 shadow-lg"
          onClick={() => setActiveElement(activeElement ? null : 'wind')}
        >
          <Wind className={cn("h-6 w-6", activeElement === 'wind' && "text-emerald-500 animate-spin-slow")} />
        </Button>
      </div>

      {/* Audio Elements */}
      {/* Background Ambient Chimes */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
        src="https://assets.mixkit.co/sfx/preview/mixkit-wind-chimes-in-the-breeze-1158.mp3"
      />
      
      {/* Instant Feedback Chime */}
      <audio
        ref={clickChimeRef}
        preload="auto"
        src="https://assets.mixkit.co/sfx/preview/mixkit-zen-meditation-bowl-gong-2087.mp3"
      />

      {/* Info Overlay */}
      <AnimatePresence>
        {activeElement === 'wind' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute top-8 right-8 max-w-xs"
          >
            <Card className="p-4 bg-white/90 backdrop-blur-md border-emerald-100 shadow-xl">
              <div className="flex items-center space-x-2 mb-2">
                <Sparkles className="w-4 h-4 text-emerald-500" />
                <h3 className="font-semibold text-emerald-900">Zen Tip</h3>
              </div>
              <p className="text-sm text-emerald-800/80 leading-relaxed">
                Focus on the gentle sound of the wind chimes. Let each note clear your mind of daily stress.
              </p>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Disclaimer */}
      <div className="absolute top-4 left-4">
        <span className="text-[10px] uppercase tracking-widest text-emerald-800/40 font-bold">
          Educational Purpose Only
        </span>
      </div>
    </div>
  );
}