import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Wind, Sparkles, Leaf, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function GardenScene() {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [activeElement, setActiveElement] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const chimeRef = useRef<HTMLAudioElement | null>(null);

  // Attempt to play audio automatically on mount
  useEffect(() => {
    const playAudio = async () => {
      if (audioRef.current) {
        try {
          // Browsers allow autoplay if the user interacted with the previous page
          await audioRef.current.play();
          setIsAudioPlaying(true);
        } catch (error) {
          console.log("Autoplay blocked. Waiting for user interaction.");
        }
      }
    };

    const timer = setTimeout(playAudio, 1000);
    return () => clearTimeout(timer);
  }, []);

  const toggleAudio = () => {
    if (audioRef.current && chimeRef.current) {
      if (isAudioPlaying) {
        audioRef.current.pause();
        setIsAudioPlaying(false);
      } else {
        // Play a single "bell" chime immediately for instant feedback
        chimeRef.current.currentTime = 0;
        chimeRef.current.play().catch(e => console.log("Chime blocked", e));
        
        // Start the background loop
        audioRef.current.play().catch(e => console.log("Loop blocked", e));
        setIsAudioPlaying(true);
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
                rotate: [0, 1, -1, 0],
                scale: [1, 1.02, 1]
              }}
              transition={{ 
                duration: 10, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="w-64 h-64 md:w-96 md:h-96 bg-emerald-800/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-emerald-200"
            >
              <Leaf className="w-32 h-32 text-emerald-600 opacity-40" />
            </motion.div>
            
            {/* Floating Particles */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-emerald-400 rounded-full"
                animate={{
                  x: [Math.random() * 400 - 200, Math.random() * 400 - 200],
                  y: [Math.random() * 400 - 200, Math.random() * 400 - 200],
                  opacity: [0, 0.5, 0],
                }}
                transition={{
                  duration: 5 + Math.random() * 5,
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
            "bg-white/90 backdrop-blur-md border-emerald-100 hover:bg-emerald-50 text-emerald-800 rounded-full px-8 h-14 shadow-lg transition-all hover:scale-105",
            isAudioPlaying && "border-emerald-500 ring-2 ring-emerald-200"
          )}
        >
          {isAudioPlaying ? (
            <><Volume2 className="mr-2 h-5 w-5 text-emerald-600" /> Mute Chimes</>
          ) : (
            <><VolumeX className="mr-2 h-5 w-5" /> Play Chimes</>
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
      {/* Background Loop */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
        src="https://assets.mixkit.co/sfx/preview/mixkit-wind-chimes-singing-bowl-2658.mp3"
      />
      
      {/* Instant Chime Effect */}
      <audio
        ref={chimeRef}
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