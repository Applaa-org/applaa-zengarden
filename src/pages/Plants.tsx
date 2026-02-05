import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Info, Wind, Sparkles, ArrowRight, X, Volume2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';

const plants = [
  {
    id: 1,
    name: "Peace Lily",
    scientificName: "Spathiphyllum",
    category: "Indoor",
    description: "Known for its striking white blooms and air-purifying qualities, the Peace Lily is a symbol of tranquility.",
    details: "The Peace Lily is not just a beautiful houseplant; it's a powerhouse of air purification. It can filter out harmful toxins like benzene and formaldehyde. In a zen garden, it represents the purity of thought and the calming presence of nature. It thrives in low to medium light and prefers consistently moist soil.",
    care: "Low light, water weekly, keep soil moist.",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e7355?auto=format&fit=crop&q=80&w=800",
    color: "bg-emerald-50"
  },
  {
    id: 2,
    name: "Japanese Maple",
    scientificName: "Acer palmatum",
    category: "Outdoor",
    description: "A cornerstone of traditional zen gardens, famous for its delicate, hand-like leaves and vibrant colors.",
    details: "The Japanese Maple is the soul of the traditional Zen garden. Its changing colors through the seasons remind us of the impermanence of life (Mono no aware). The delicate structure of its branches creates a sense of 'shibui'—a simple, subtle, and unobtrusive beauty. It requires well-drained soil and protection from harsh winds.",
    care: "Partial shade, well-drained soil, seasonal pruning.",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800",
    color: "bg-red-50"
  },
  {
    id: 3,
    name: "Snake Plant",
    scientificName: "Dracaena trifasciata",
    category: "Indoor",
    description: "An incredibly resilient plant that brings architectural structure and clean air to any space.",
    details: "The Snake Plant, or 'Mother-in-law's tongue', is virtually indestructible, making it perfect for beginners. Its upright, sword-like leaves represent strength and resilience. It is unique for its ability to convert CO2 into oxygen at night, making it an ideal bedroom companion for better sleep and mental clarity.",
    care: "Low to bright light, water every 2-3 weeks.",
    image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bac?auto=format&fit=crop&q=80&w=800",
    color: "bg-green-50"
  },
  {
    id: 4,
    name: "Bonsai Juniper",
    scientificName: "Juniperus procumbens",
    category: "Specialty",
    description: "The art of bonsai captured in a hardy evergreen, representing patience and harmony.",
    details: "Bonsai is the ultimate expression of human harmony with nature. This Juniper variety is prized for its rugged bark and ability to be shaped into dramatic, wind-swept forms. Caring for a bonsai is a meditative practice in itself, requiring patience, observation, and a gentle touch. It symbolizes longevity and the beauty of age.",
    care: "Full sun, daily misting, precise pruning.",
    image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&q=80&w=800",
    color: "bg-teal-50"
  }
];

export default function Plants() {
  const [selectedPlant, setSelectedPlant] = useState<typeof plants[0] | null>(null);
  const chimeRef = useRef<HTMLAudioElement | null>(null);

  const handlePlantClick = (plant: typeof plants[0]) => {
    // Play chime sound
    if (chimeRef.current) {
      chimeRef.current.currentTime = 0;
      chimeRef.current.play().catch(e => console.log("Chime blocked", e));
    }
    setSelectedPlant(plant);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/50 to-white pb-20">
      {/* Audio for Chimes */}
      <audio 
        ref={chimeRef} 
        src="https://assets.mixkit.co/sfx/preview/mixkit-zen-meditation-bowl-gong-2087.mp3" 
        preload="auto"
      />

      <div className="container mx-auto px-4 pt-32">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-6"
          >
            <Leaf className="w-4 h-4" />
            <span>Botanical Collection</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-emerald-950 mb-6 tracking-tight"
          >
            Zen Garden <span className="text-emerald-600">Flora</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-emerald-800/70 leading-relaxed"
          >
            Discover the plants that bring peace, balance, and life to your sanctuary. 
            Click on any plant to hear the chimes and learn its story.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {plants.map((plant, index) => (
            <motion.div
              key={plant.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card 
                className="h-full flex flex-col overflow-hidden border-emerald-100/50 hover:shadow-2xl hover:shadow-emerald-200/50 transition-all duration-500 group cursor-pointer"
                onClick={() => handlePlantClick(plant)}
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={plant.image} 
                    alt={plant.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <div className="flex items-center text-white space-x-2">
                      <Volume2 className="w-5 h-5 animate-pulse" />
                      <span className="text-sm font-medium">Click to hear chimes</span>
                    </div>
                  </div>
                  <Badge className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-emerald-700 border-emerald-100 hover:bg-white">
                    {plant.category}
                  </Badge>
                </div>
                
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-2xl text-emerald-950 group-hover:text-emerald-600 transition-colors">
                        {plant.name}
                      </CardTitle>
                      <CardDescription className="italic text-emerald-600/70">
                        {plant.scientificName}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="flex-grow">
                  <p className="text-emerald-800/70 mb-6 leading-relaxed line-clamp-3">
                    {plant.description}
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-emerald-700/60">
                    <div className="flex items-center">
                      <Wind className="w-4 h-4 mr-1" />
                      <span>Air Purifying</span>
                    </div>
                    <div className="flex items-center">
                      <Sparkles className="w-4 h-4 mr-1" />
                      <span>Zen Choice</span>
                    </div>
                  </div>
                </CardContent>
                
                <CardFooter className="border-t border-emerald-50 bg-emerald-50/30 p-6">
                  <Button 
                    variant="ghost" 
                    className="w-full justify-between text-emerald-700 hover:text-emerald-800 hover:bg-emerald-100/50 group/btn"
                  >
                    Read More & Hear Chimes
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Plant Detail Dialog */}
      <Dialog open={!!selectedPlant} onOpenChange={(open) => !open && setSelectedPlant(null)}>
        <DialogContent className="max-w-2xl bg-white/95 backdrop-blur-xl border-emerald-100">
          {selectedPlant && (
            <>
              <DialogHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Badge variant="outline" className="text-emerald-600 border-emerald-200">
                    {selectedPlant.category}
                  </Badge>
                  <div className="flex items-center text-emerald-500 text-xs">
                    <Volume2 className="w-3 h-3 mr-1" />
                    <span>Chime played</span>
                  </div>
                </div>
                <DialogTitle className="text-3xl font-bold text-emerald-950">
                  {selectedPlant.name}
                </DialogTitle>
                <DialogDescription className="text-lg italic text-emerald-600">
                  {selectedPlant.scientificName}
                </DialogDescription>
              </DialogHeader>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
                <div className="rounded-2xl overflow-hidden h-64 shadow-lg">
                  <img 
                    src={selectedPlant.image} 
                    alt={selectedPlant.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-emerald-900 flex items-center">
                      <Info className="w-4 h-4 mr-2 text-emerald-500" />
                      The Story
                    </h4>
                    <p className="text-emerald-800/80 text-sm leading-relaxed mt-1">
                      {selectedPlant.details}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
                    <h4 className="font-semibold text-emerald-900 text-sm mb-1">Care Instructions</h4>
                    <p className="text-emerald-700 text-sm italic">
                      {selectedPlant.care}
                    </p>
                  </div>
                </div>
              </div>
              
              <DialogFooter>
                <Button 
                  onClick={() => setSelectedPlant(null)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-8"
                >
                  Close Sanctuary
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}