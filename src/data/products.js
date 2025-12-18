export const PRODUCTS = [
  {
    id: 1,
    name: 'Luxury Silk Hijab - Emerald',
    category: 'hijabs',
    price: 8500,
    oldPrice: 12000,
    description: 'Premium silk blend hijab with elegant drape',
    colors: ['#1a4d2e', '#2d6a4f', '#40916c'],
    sizes: ['Standard'],
    icon: '🧕',
    badge: 'Sale'
  },
  {
    id: 2,
    name: 'Classic Cotton Hijab - Ivory',
    category: 'hijabs',
    price: 4500,
    description: 'Breathable cotton hijab for everyday comfort',
    colors: ['#fafafa', '#f5e6c8', '#e6d5b8'],
    sizes: ['Standard'],
    icon: '🧕'
  },
  {
    id: 3,
    name: 'Premium Chiffon Hijab - Gold',
    category: 'hijabs',
    price: 6500,
    description: 'Lightweight chiffon with elegant shimmer',
    colors: ['#d4af37', '#c5a028', '#b89120'],
    sizes: ['Standard'],
    icon: '🧕',
    badge: 'New'
  },
  {
    id: 4,
    name: 'Classic White Jallabiya',
    category: 'jallabiyas',
    price: 15000,
    oldPrice: 18000,
    description: 'Premium cotton blend for comfort and style',
    colors: ['#ffffff', '#fafafa'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    icon: '👔',
    badge: 'Sale'
  },
  {
    id: 5,
    name: 'Elegant Black Jallabiya',
    category: 'jallabiyas',
    price: 16500,
    description: 'Formal jallabiya perfect for special occasions',
    colors: ['#2c2c2c', '#1a1a1a'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    icon: '👔'
  },
  {
    id: 6,
    name: 'Traditional Beige Jallabiya',
    category: 'jallabiyas',
    price: 14000,
    description: 'Classic design with modern comfort',
    colors: ['#f5e6c8', '#e6d5b8'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    icon: '👔'
  },
  {
    id: 7,
    name: 'Emerald Harmony Couples Set',
    category: 'couples',
    price: 28000,
    oldPrice: 35000,
    description: 'Matching hijab and jallabiya in elegant emerald',
    colors: ['#1a4d2e', '#2d6a4f'],
    sizes: ['M', 'L', 'XL'],
    icon: '💑',
    badge: 'Popular'
  },
  {
    id: 8,
    name: 'Golden Elegance Couples Set',
    category: 'couples',
    price: 32000,
    description: 'Luxurious gold-themed matching set',
    colors: ['#d4af37', '#c5a028'],
    sizes: ['M', 'L', 'XL'],
    icon: '💑',
    badge: 'New'
  },
  {
    id: 9,
    name: 'Pearl White Couples Set',
    category: 'couples',
    price: 30000,
    description: 'Classic white matching set for special occasions',
    colors: ['#ffffff', '#fafafa'],
    sizes: ['M', 'L', 'XL'],
    icon: '💑'
  },
  // Niqabi Hijabs
  {
    id: 10,
    name: 'Premium Niqabi Set - Black',
    category: 'niqabi',
    price: 7500,
    description: 'Complete niqabi set with premium face veil for modest coverage',
    colors: ['#000000', '#1a1a1a', '#2c2c2c'],
    sizes: ['Standard'],
    icon: '👤',
    badge: 'Popular'
  },
  {
    id: 11,
    name: 'Elegant Niqabi Set - Navy',
    category: 'niqabi',
    price: 7000,
    description: 'Breathable niqabi hijab with adjustable face veil',
    colors: ['#1e3a5f', '#2c5282', '#3b6ea5'],
    sizes: ['Standard'],
    icon: '👤'
  },
  {
    id: 12,
    name: 'Luxury Niqabi Set - Charcoal',
    category: 'niqabi',
    price: 8500,
    oldPrice: 10000,
    description: 'Premium fabric niqabi with elegant drape and comfort',
    colors: ['#36454f', '#4a5568', '#5a6c7d'],
    sizes: ['Standard'],
    icon: '👤',
    badge: 'Sale'
  },
  // Hajj and Umrah Hijabs
  {
    id: 13,
    name: 'Hajj Essential Hijab - White',
    category: 'hajj-umrah',
    price: 5500,
    description: 'Lightweight quick-dry hijab perfect for pilgrimage',
    colors: ['#ffffff', '#fafafa'],
    sizes: ['Standard'],
    icon: '🕋',
    badge: 'Best Seller'
  },
  {
    id: 14,
    name: 'Umrah Comfort Hijab - Cream',
    category: 'hajj-umrah',
    price: 5000,
    description: 'Breathable cotton blend for long hours of worship',
    colors: ['#f5e6c8', '#faf0e6', '#fff8dc'],
    sizes: ['Standard'],
    icon: '🕋'
  },
  {
    id: 15,
    name: 'Pilgrimage Premium Set - Ivory',
    category: 'hajj-umrah',
    price: 6500,
    description: 'Complete hajj/umrah set with moisture-wicking fabric',
    colors: ['#fffff0', '#fafafa', '#f5f5dc'],
    sizes: ['Standard'],
    icon: '🕋',
    badge: 'New'
  },
  // Sports Hijabs
  {
    id: 16,
    name: 'Active Performance Hijab - Black',
    category: 'sports',
    price: 6000,
    description: 'Moisture-wicking sports hijab with secure fit',
    colors: ['#000000', '#1a1a1a', '#2c2c2c'],
    sizes: ['S', 'M', 'L'],
    icon: '⚽',
    badge: 'Popular'
  },
  {
    id: 17,
    name: 'Athletic Hijab - Navy Blue',
    category: 'sports',
    price: 5500,
    description: 'Breathable sports hijab for all athletic activities',
    colors: ['#1e3a5f', '#2c5282', '#3b6ea5'],
    sizes: ['S', 'M', 'L'],
    icon: '⚽'
  },
  {
    id: 18,
    name: 'Pro Sports Hijab - Charcoal',
    category: 'sports',
    price: 7000,
    oldPrice: 8500,
    description: 'Professional-grade sports hijab with anti-slip technology',
    colors: ['#36454f', '#4a5568', '#5a6c7d'],
    sizes: ['S', 'M', 'L'],
    icon: '⚽',
    badge: 'Sale'
  }
];
