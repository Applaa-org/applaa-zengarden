import Header from '@/components/Header';
import { plants } from '@/data/garden';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MadeWithApplaa } from '@/components/made-with-applaa';

export default function Plants() {
  return (
    <div className="min-h-screen bg-emerald-50 flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-emerald-950 mb-4">Garden Flora</h1>
          <p className="text-emerald-800/70 max-w-2xl mx-auto">
            Discover the symbolic meanings and characteristics of the plants that make a Zen garden truly special.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plants.map((plant, index) => (
            <motion.div
              key={plant.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300 group h-full flex flex-col">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={plant.image} 
                    alt={plant.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-white/90 text-emerald-800 hover:bg-white">{plant.category}</Badge>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-2xl font-bold text-emerald-950">{plant.name}</CardTitle>
                  </div>
                  <p className="text-sm italic text-emerald-600 font-medium">{plant.scientificName}</p>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-emerald-800/70 mb-6 leading-relaxed">
                    {plant.description}
                  </p>
                  <div className="pt-4 border-t border-emerald-50">
                    <span className="text-xs uppercase tracking-widest text-emerald-400 font-bold block mb-1">Symbolism</span>
                    <p className="text-emerald-900 font-semibold">{plant.meaning}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>

      <footer className="py-8 border-t border-emerald-100">
        <MadeWithApplaa />
      </footer>
    </div>
  );
}