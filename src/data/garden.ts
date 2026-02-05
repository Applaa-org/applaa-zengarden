export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  image: string;
  category: 'Tree' | 'Flower' | 'Shrub' | 'Moss';
  meaning: string;
}

export const plants: Plant[] = [
  {
    id: '1',
    name: 'Japanese Maple',
    scientificName: 'Acer palmatum',
    description: 'A staple of Zen gardens, known for its delicate, hand-shaped leaves that turn brilliant shades of red and orange in autumn.',
    image: 'https://images.unsplash.com/photo-1502082553245-f0bc7a20044f?auto=format&fit=crop&q=80&w=800',
    category: 'Tree',
    meaning: 'Balance and peace'
  },
  {
    id: '2',
    name: 'Cherry Blossom',
    scientificName: 'Prunus serrulata',
    description: 'The iconic Sakura tree represents the ephemeral nature of life with its stunning but short-lived pink blooms.',
    image: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&q=80&w=800',
    category: 'Tree',
    meaning: 'Renewal and hope'
  },
  {
    id: '3',
    name: 'Bamboo',
    scientificName: 'Bambusoideae',
    description: 'Fast-growing and resilient, bamboo adds vertical interest and a soothing rustling sound when the wind blows.',
    image: 'https://images.unsplash.com/photo-1470058869958-2a77ade41c02?auto=format&fit=crop&q=80&w=800',
    category: 'Shrub',
    meaning: 'Strength and flexibility'
  },
  {
    id: '4',
    name: 'White Lotus',
    scientificName: 'Nelumbo nucifera',
    description: 'Rising from the mud to bloom in pure white, the lotus is a powerful symbol of purity and enlightenment.',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800',
    category: 'Flower',
    meaning: 'Purity and awakening'
  },
  {
    id: '5',
    name: 'Kyoto Moss',
    scientificName: 'Bryophyta',
    description: 'Velvety green moss carpets the ground, creating a sense of ancient, undisturbed nature and soft tranquility.',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&q=80&w=800',
    category: 'Moss',
    meaning: 'Maternal love and protection'
  },
  {
    id: '6',
    name: 'Azalea',
    scientificName: 'Rhododendron',
    description: 'Vibrant shrubs that provide bursts of color, often pruned into rounded shapes to mimic hills or clouds.',
    image: 'https://images.unsplash.com/photo-1466781783364-391eaf50cf2b?auto=format&fit=crop&q=80&w=800',
    category: 'Shrub',
    meaning: 'Temperance and passion'
  }
];

export const sounds = [
  {
    id: 'chimes',
    name: 'Wind Chimes',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Placeholder
    icon: 'Wind'
  },
  {
    id: 'water',
    name: 'Running Water',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', // Placeholder
    icon: 'Waves'
  }
];