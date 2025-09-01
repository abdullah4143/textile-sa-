// Stock Images from Unsplash
export const STOCK_IMAGES = {
  // Hero and Backgrounds
  hero: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop',
  heroAlt: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=1920&h=1080&fit=crop',
  aboutHero: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop',
  processHero: 'https://images.unsplash.com/photo-1562408590-e32931084e23?w=1920&h=1080&fit=crop',
  contactHero: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop',
  
  // Company and Factory
  factory: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
  factoryFloor: 'https://images.unsplash.com/photo-1562408590-e32931084e23?w=800&h=600&fit=crop',
  team: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop',
  office: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
  
  // Products - Home Textiles
  bedding: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&h=400&fit=crop',
  pillows: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop',
  curtains: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=600&h=400&fit=crop',
  homeDecor: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&h=400&fit=crop',
  
  // Products - Terry Towels
  towels: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=400&fit=crop',
  bathTowels: 'https://images.unsplash.com/photo-1620912938012-d0eb75830bb5?w=600&h=400&fit=crop',
  beachTowels: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop',
  
  // Products - Institutional
  hotel: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop',
  hospital: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600&h=400&fit=crop',
  restaurant: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
  
  // Products - Fabrics
  fabric1: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
  fabric2: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=600&h=400&fit=crop',
  cotton: 'https://images.unsplash.com/photo-1495121605193-b116b5b9c5fe?w=600&h=400&fit=crop',
  denim: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=400&fit=crop',
  
  // Products - Garments
  shirts: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=400&fit=crop',
  polo: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=600&h=400&fit=crop',
  uniforms: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=600&h=400&fit=crop',
  
  // Gallery Images
  gallery1: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
  gallery2: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&h=600&fit=crop',
  gallery3: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
  gallery4: 'https://images.unsplash.com/photo-1562408590-e32931084e23?w=800&h=600&fit=crop',
  gallery5: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop',
  gallery6: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
  gallery7: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&h=600&fit=crop',
  gallery8: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop',
  gallery9: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&h=600&fit=crop',
  gallery10: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
  gallery11: 'https://images.unsplash.com/photo-1495121605193-b116b5b9c5fe?w=800&h=600&fit=crop',
  gallery12: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=600&fit=crop',
  
  // Sustainability
  sustainability: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop',
  recycling: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&h=400&fit=crop',
  organic: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=400&fit=crop',
  greenEnergy: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&h=400&fit=crop'
} as const

// Product Details with Images
export const PRODUCT_DETAILS = [
  {
    id: 'premium-bed-sheets',
    name: 'Premium Bed Sheets',
    category: 'home-textiles',
    price: '$45 - $85',
    image: STOCK_IMAGES.bedding,
    description: 'Luxury Egyptian cotton bed sheets with 400+ thread count',
    specifications: ['100% Egyptian Cotton', '400+ Thread Count', 'Percale Weave', 'Pre-shrunk'],
    colors: ['White', 'Ivory', 'Light Blue', 'Sage Green', 'Charcoal'],
    sizes: ['Twin', 'Full', 'Queen', 'King', 'Cal King']
  },
  {
    id: 'luxury-towel-sets',
    name: 'Luxury Towel Sets',
    category: 'terry-towels',
    price: '$35 - $65',
    image: STOCK_IMAGES.towels,
    description: 'Premium terry towels made from 100% combed cotton',
    specifications: ['100% Combed Cotton', '650 GSM', 'Zero Twist', 'Highly Absorbent'],
    colors: ['White', 'Beige', 'Navy', 'Charcoal', 'Sage'],
    sizes: ['Hand Towel', 'Bath Towel', 'Bath Sheet']
  },
  {
    id: 'hotel-collection-linens',
    name: 'Hotel Collection Linens',
    category: 'institutional',
    price: '$25 - $120',
    image: STOCK_IMAGES.hotel,
    description: 'Commercial-grade linens for hospitality industry',
    specifications: ['Hospitality Grade', 'Industrial Washing Compatible', 'Stain Resistant', 'Durable'],
    colors: ['White', 'Ivory', 'Light Grey'],
    sizes: ['Single', 'Double', 'Queen', 'King']
  },
  {
    id: 'organic-cotton-fabric',
    name: 'Organic Cotton Fabric',
    category: 'fabrics',
    price: '$8 - $15/yard',
    image: STOCK_IMAGES.cotton,
    description: 'GOTS certified organic cotton fabrics',
    specifications: ['GOTS Certified', '100% Organic Cotton', 'Natural Dyes', 'Biodegradable'],
    colors: ['Natural', 'White', 'Ecru', 'Light Grey'],
    sizes: ['By Yard', '15 yard minimum']
  },
  {
    id: 'custom-polo-shirts',
    name: 'Custom Polo Shirts',
    category: 'garments',
    price: '$12 - $25',
    image: STOCK_IMAGES.polo,
    description: 'High-quality polo shirts for corporate and casual wear',
    specifications: ['100% Cotton Pique', 'Pre-shrunk', 'Colorfast', 'Custom Embroidery Available'],
    colors: ['White', 'Black', 'Navy', 'Red', 'Royal Blue', 'Forest Green'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'XXXL']
  },
  {
    id: 'decorative-cushions',
    name: 'Decorative Cushions',
    category: 'home-textiles',
    price: '$15 - $35',
    image: STOCK_IMAGES.pillows,
    description: 'Elegant decorative cushions for home styling',
    specifications: ['Premium Fabric Cover', 'Hidden Zipper', 'Removable Cover', 'Hypoallergenic Fill'],
    colors: ['Cream', 'Gold', 'Teal', 'Burgundy', 'Charcoal'],
    sizes: ['12x12"', '16x16"', '18x18"', '20x20"']
  },
  {
    id: 'beach-towels',
    name: 'Beach Towels',
    category: 'terry-towels',
    price: '$20 - $40',
    image: STOCK_IMAGES.beachTowels,
    description: 'Extra-large beach towels with vibrant designs',
    specifications: ['100% Cotton Terry', '450 GSM', 'Quick Dry', 'Sand Resistant'],
    colors: ['Tropical Blue', 'Sunset Orange', 'Ocean Green', 'Coral Pink'],
    sizes: ['30x60"', '35x70"']
  },
  {
    id: 'denim-fabric',
    name: 'Premium Denim Fabric',
    category: 'fabrics',
    price: '$6 - $12/yard',
    image: STOCK_IMAGES.denim,
    description: 'High-quality denim fabric for apparel manufacturing',
    specifications: ['100% Cotton Denim', '12-16 oz Weight', 'Sanforized', 'Enzyme Washed'],
    colors: ['Raw Indigo', 'Light Blue', 'Dark Blue', 'Black'],
    sizes: ['By Yard', '50 yard minimum']
  }
] as const

// Gallery Categories
export const GALLERY_CATEGORIES = [
  {
    id: 'all',
    name: 'All',
    count: 12
  },
  {
    id: 'factory',
    name: 'Manufacturing',
    count: 4
  },
  {
    id: 'products',
    name: 'Products',
    count: 5
  },
  {
    id: 'quality',
    name: 'Quality Control',
    count: 3
  }
] as const

// Gallery Items
export const GALLERY_ITEMS = [
  {
    id: '1',
    image: STOCK_IMAGES.gallery1,
    title: 'Modern Weaving Facility',
    category: 'factory',
    description: 'State-of-the-art weaving machines producing premium fabrics'
  },
  {
    id: '2',
    image: STOCK_IMAGES.gallery2,
    title: 'Quality Cotton Fabrics',
    category: 'products',
    description: 'Premium cotton fabrics in various textures and colors'
  },
  {
    id: '3',
    image: STOCK_IMAGES.gallery3,
    title: 'Production Floor',
    category: 'factory',
    description: 'Our skilled team at work on the production floor'
  },
  {
    id: '4',
    image: STOCK_IMAGES.gallery4,
    title: 'Quality Inspection',
    category: 'quality',
    description: 'Rigorous quality control processes ensure excellence'
  },
  {
    id: '5',
    image: STOCK_IMAGES.gallery5,
    title: 'Team Collaboration',
    category: 'factory',
    description: 'Our dedicated team working together for excellence'
  },
  {
    id: '6',
    image: STOCK_IMAGES.gallery6,
    title: 'Modern Office Space',
    category: 'factory',
    description: 'Our modern offices where innovation meets tradition'
  },
  {
    id: '7',
    image: STOCK_IMAGES.gallery7,
    title: 'Premium Bedding Collection',
    category: 'products',
    description: 'Luxury bedding sets with premium cotton'
  },
  {
    id: '8',
    image: STOCK_IMAGES.gallery8,
    title: 'Decorative Pillows',
    category: 'products',
    description: 'Elegant decorative pillows for home styling'
  },
  {
    id: '9',
    image: STOCK_IMAGES.gallery9,
    title: 'Terry Towel Collection',
    category: 'products',
    description: 'Premium terry towels in various sizes and colors'
  },
  {
    id: '10',
    image: STOCK_IMAGES.gallery10,
    title: 'Hotel Linen Collection',
    category: 'products',
    description: 'Commercial-grade linens for hospitality industry'
  },
  {
    id: '11',
    image: STOCK_IMAGES.gallery11,
    title: 'Fabric Testing Lab',
    category: 'quality',
    description: 'Advanced testing ensures all fabrics meet international standards'
  },
  {
    id: '12',
    image: STOCK_IMAGES.gallery12,
    title: 'Final Quality Check',
    category: 'quality',
    description: 'Every product undergoes thorough final inspection'
  }
] as const