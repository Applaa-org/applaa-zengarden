import Header from '@/components/Header';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { motion } from 'framer-motion';
import { Leaf, Heart, Shield, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-emerald-50 flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-12 md:py-24">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl font-bold text-emerald-950 mb-6">Our Mission</h1>
            <p className="text-xl text-emerald-800/70 leading-relaxed">
              ZenGarden was created to provide a digital refuge for those seeking a moment of peace in an increasingly loud world.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 mb-24">
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-emerald-950">The Philosophy</h2>
              <p className="text-emerald-800/70 leading-relaxed">
                Traditional Zen gardens (Karesansui) are designed to aid meditation. They use minimal elements to represent vast landscapes, encouraging the viewer to look inward.
              </p>
              <p className="text-emerald-800/70 leading-relaxed">
                We've translated these principles into a digital experience, focusing on clean lines, natural palettes, and soothing auditory feedback.
              </p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-emerald-100">
              <img 
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800" 
                alt="Meditation" 
                className="rounded-2xl mb-6 w-full h-48 object-cover"
              />
              <h3 className="text-xl font-bold text-emerald-950 mb-2">Digital Wellness</h3>
              <p className="text-emerald-800/60 text-sm">
                Our goal is to reduce screen fatigue and promote mental clarity through intentional design.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-<applaa-write path="src/pages/About.tsx" description="Completing the About page for ZenGarden">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <Stat icon={<Leaf className="w-6 h-6" />} label="Natural" />
            <Stat icon={<Heart className="w-6 h-6" />} label="Mindful" />
            <Stat icon={<Shield className="w-6 h-6" />} label="Secure" />
            <Stat icon={<Sparkles className="w-6 h-6" />} label="Pure" />
          </div>

          <div className="mt-24 p-12 rounded-[3rem] bg-emerald-900 text-emerald-50 text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to find your calm?</h2>
            <p className="text-emerald-200/70 mb-8 max-w-xl mx-auto">
              Join thousands of others who use ZenGarden as their daily digital sanctuary.
            </p>
            <div className="flex justify-center">
              <a href="/garden" className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-4 px-10 rounded-full transition-all hover:scale-105 shadow-xl shadow-emerald-950/20">
                Enter the Garden
              </a>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-8 border-t border-emerald-100">
        <MadeWithApplaa />
      </footer>
    </div>
  );
}

function Stat({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center space-y-2">
      <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
        {icon}
      </div>
      <span className="text-sm font-bold text-emerald-900 uppercase tracking-widest">{label}</span>
    </div>
  );
}