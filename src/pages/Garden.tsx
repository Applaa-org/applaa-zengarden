import Header from '@/components/Header';
import GardenScene from '@/components/GardenScene';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';

export default function Garden() {
  return (
    <div className="min-h-screen bg-emerald-50 flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-emerald-950 mb-4">The Sanctuary</h1>
            <p className="text-emerald-800/70 max-w-2xl mx-auto">
              Take a deep breath. Interact with the garden elements and toggle the wind chimes to begin your relaxation session.
            </p>
          </div>

          <GardenScene />

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <div className="bg-white/60 backdrop-blur-sm p-8 rounded-3xl border border-emerald-100">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Info className="w-5 h-5 text-emerald-600" />
                </div>
                <h2 className="text-xl font-bold text-emerald-950">How to use</h2>
              </div>
              <ul className="space-y-3 text-emerald-800/70">
                <li className="flex items-start">
                  <span className="w-6 h-6 rounded-full bg-emerald-200 text-emerald-700 text-xs flex items-center justify-center mr-3 mt-0.5 shrink-0">1</span>
                  <span>Click "Play Chimes" to activate the soothing audio background.</span>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 rounded-full bg-emerald-200 text-emerald-700 text-xs flex items-center justify-center mr-3 mt-0.5 shrink-0">2</span>
                  <span>Use the wind icon to toggle mindfulness tips.</span>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 rounded-full bg-emerald-200 text-emerald-700 text-xs flex items-center justify-center mr-3 mt-0.5 shrink-0">3</span>
                  <span>Spend at least 5 minutes here for maximum benefit.</span>
                </li>
              </ul>
            </div>

            <div className="bg-emerald-900 p-8 rounded-3xl text-emerald-50 shadow-xl">
              <h2 className="text-xl font-bold mb-4">Mindfulness Quote</h2>
              <blockquote className="text-lg italic text-emerald-200/80 leading-relaxed mb-6">
                "The soul always knows what to do to heal itself. The challenge is to silence the mind."
              </blockquote>
              <p className="text-sm text-emerald-400">— Caroline Myss</p>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="py-8 border-t border-emerald-100">
        <MadeWithApplaa />
      </footer>
    </div>
  );
}