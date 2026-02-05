import { Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { Leaf, ArrowRight, Sparkles, ShieldCheck, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import { MadeWithApplaa } from '@/components/made-with-applaa';

export default function Index() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-emerald-50 flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-12 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Find your inner peace</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-emerald-950 leading-tight mb-6">
              Your Digital <span className="text-emerald-600">Zen Garden</span>
            </h1>
            <p className="text-lg text-emerald-800/70 mb-8 leading-relaxed max-w-lg">
              Escape the noise of the digital world. Immerse yourself in a tranquil space designed for mindfulness, relaxation, and visual harmony.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/garden">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-8 h-14 text-lg shadow-lg shadow-emerald-200 transition-all hover:scale-105">
                  Enter the Garden <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/plants">
                <Button size="lg" variant="outline" className="border-emerald-200 text-emerald-800 hover:bg-emerald-50 rounded-full px-8 h-14 text-lg">
                  Explore Plants
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1557431177-36141475c676?auto=format&fit=crop&q=80&w=1000" 
                alt="Zen Garden" 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 to-transparent" />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-emerald-200 rounded-full blur-2xl opacity-60 animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-teal-100 rounded-full blur-3xl opacity-60 animate-pulse delay-700" />
          </motion.div>
        </div>

        {/* Features Section */}
        <section className="mt-32 grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Leaf className="w-8 h-8 text-emerald-600" />}
            title="Visual Serenity"
            description="Carefully curated visuals that promote calm and reduce cognitive load."
          />
          <FeatureCard 
            icon={<Heart className="w-8 h-8 text-emerald-600" />}
            title="Mindful Audio"
            description="High-quality wind chimes and nature sounds to anchor your focus."
          />
          <FeatureCard 
            icon={<ShieldCheck className="w-8 h-8 text-emerald-600" />}
            title="Safe Space"
            description="A private, ad-free environment dedicated solely to your well-being."
          />
        </section>
      </main>

      <footer className="bg-emerald-950 text-emerald-100 py-12 mt-auto">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Leaf className="w-6 h-6 text-emerald-400" />
            <span className="text-xl font-bold">ZenGarden</span>
          </div>
          <p className="text-emerald-400/60 text-sm mb-8 max-w-md mx-auto">
            A digital sanctuary for the modern mind. Designed for peace, built for tranquility.
          </p>
          <div className="border-t border-emerald-900 pt-8">
            <MadeWithApplaa />
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="p-8 rounded-3xl bg-white border border-emerald-50 shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-emerald-950 mb-3">{title}</h3>
      <p className="text-emerald-800/60 leading-relaxed">{description}</p>
    </motion.div>
  );
}