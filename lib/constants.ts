// Company Information
// Company Information
export const COMPANY_INFO = {
  name: 'Textiles S.A',
  tagline: 'Threads You Can Count On Since 1998',
  description:
    'Textiles S.A is a vertically integrated textile manufacturer and exporter based in Faisalabad, Pakistan, offering premium home textiles, fabrics, and institutional linens to clients across the globe.',
  founded: '1998',
  employees: '500+',
  experience: '25+',
  address: 'Plot 489, Block E, Wapda City, Faisalabad, Pakistan',
  phone: '+92-41-8410089',
  email: 'marketing@textiles-sa.com',
  website: 'www.textiles-sa.com',
} as const;

// Contact Information
export const CONTACT_INFO = {
  address: {
    street: 'Plot 489, Block E, Wapda City',
    city: 'Faisalabad',
    state: 'Punjab',
    zip: '',
    country: 'Pakistan',
  },
  phone: {
    main: '+92-341-8410089',
    // Keeping sales/support same as main for now, unless otherwise specified
    sales: '+92-341-8410089',
    support: '+92-341-8410089',
  },
  email: {
    main: 'marketing@textiles-sa.com',
    sales: 'marketing@textiles-sa.com',
    support: 'marketing@textiles-sa.com',
  },
  hours: {
    weekdays: '9:00 AM – 5:00 PM (Mon – Sat)',
    saturday: '9:00 AM – 5:00 PM',
    sunday: 'Closed',
  },
} as const;

// Navigation
export const MAIN_NAVIGATION = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Products', href: '/products' },
  { name: 'Process', href: '/process' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Sustainability', href: '/sustainability' },
  { name: 'Contact', href: '/contact' }
] as const

// Product Categories
export const PRODUCT_CATEGORIES = [
  {
    id: 'home-textiles',
    name: 'Home Textiles',
    description: 'Premium bedding, curtains, and decorative fabrics',
    image: 'home-textiles.jpg',
    products: ['Bed Sheets', 'Duvet Covers', 'Pillowcases', 'Curtains', 'Table Linens']
  },
  {
    id: 'terry-towels',
    name: 'Terry Towels',
    description: 'Luxury bath and beach towels in various sizes',
    image: 'terry-towels.jpg',
    products: ['Bath Towels', 'Hand Towels', 'Beach Towels', 'Kitchen Towels', 'Bath Mats']
  },
  {
    id: 'institutional',
    name: 'Institutional',
    description: 'Professional-grade textiles for hospitality and healthcare',
    image: 'institutional.jpg',
    products: ['Hotel Linens', 'Hospital Textiles', 'Restaurant Linens', 'Spa Towels']
  },
  {
    id: 'fabrics',
    name: 'Fabrics',
    description: 'High-quality cotton and blended fabrics',
    image: 'fabrics.jpg',
    products: ['Cotton Fabrics', 'Polyester Blends', 'Denim', 'Canvas', 'Twill']
  },
  {
    id: 'garments',
    name: 'Garments',
    description: 'Ready-to-wear clothing and custom apparel',
    image: 'garments.jpg',
    products: ['T-Shirts', 'Polo Shirts', 'Uniforms', 'Workwear', 'Casual Wear']
  }
] as const

// Product Details for individual product pages
export const PRODUCT_DETAILS = {
  'home-textiles': {
    title: 'Home Textiles Collection',
    description: 'Transform your living space with our premium collection of home textiles. From luxurious bed sheets to elegant curtains, each piece is crafted with attention to detail and quality.',
    features: [
      'Premium cotton and cotton blends',
      'Fade-resistant colors',
      'Machine washable',
      'Available in multiple sizes',
      'Custom designs available'
    ],
    specifications: {
      'Material': '100% Cotton or Cotton Blends',
      'Thread Count': '200-800 TC',
      'Care': 'Machine wash, tumble dry low',
      'Colors': '50+ standard colors available',
      'Sizes': 'Twin, Full, Queen, King, California King'
    },
    images: [
      '/images/products/home-textiles-1.jpg',
      '/images/products/home-textiles-2.jpg',
      '/images/products/home-textiles-3.jpg'
    ],
    price: {
      from: 15,
      to: 150,
      currency: 'USD'
    }
  },
  'terry-towels': {
    title: 'Terry Towels Collection',
    description: 'Experience ultimate comfort and absorbency with our premium terry towel collection. Made from the finest cotton, these towels combine luxury with durability.',
    features: [
      '100% combed cotton',
      'High absorbency',
      'Antibacterial treatment available',
      'Various weights available',
      'Custom embroidery options'
    ],
    specifications: {
      'Material': '100% Combed Cotton',
      'Weight': '400-800 GSM',
      'Size Range': '30x50cm to 100x180cm',
      'Colors': '30+ colors available',
      'Features': 'Quick-dry, fade-resistant'
    },
    images: [
      '/images/products/terry-towels-1.jpg',
      '/images/products/terry-towels-2.jpg',
      '/images/products/terry-towels-3.jpg'
    ],
    price: {
      from: 8,
      to: 45,
      currency: 'USD'
    }
  },
  'institutional': {
    title: 'Institutional Textiles',
    description: 'Professional-grade textiles designed for commercial use. Our institutional collection meets the demanding requirements of hotels, hospitals, and restaurants.',
    features: [
      'Commercial-grade durability',
      'Stain-resistant treatments',
      'Industrial washing compatible',
      'Bulk ordering available',
      'Custom specifications'
    ],
    specifications: {
      'Material': 'Cotton/Polyester Blends',
      'Durability': '500+ wash cycles',
      'Treatments': 'Stain-resistant, antimicrobial',
      'Compliance': 'Hotel & healthcare standards',
      'MOQ': '1000+ pieces'
    },
    images: [
      '/images/products/institutional-1.jpg',
      '/images/products/institutional-2.jpg',
      '/images/products/institutional-3.jpg'
    ],
    price: {
      from: 12,
      to: 85,
      currency: 'USD'
    }
  },
  'fabrics': {
    title: 'Premium Fabrics',
    description: 'High-quality fabrics for fashion, upholstery, and industrial applications. Our fabric collection offers versatility and reliability for various manufacturing needs.',
    features: [
      'Multiple fiber compositions',
      'Consistent quality control',
      'Custom dyeing available',
      'Various weights and finishes',
      'Sustainable options'
    ],
    specifications: {
      'Composition': 'Cotton, Polyester, Blends',
      'Weight': '100-600 GSM',
      'Width': '44"-60" standard',
      'Finish': 'Raw, dyed, printed',
      'MOQ': '500+ meters'
    },
    images: [
      '/images/products/fabrics-1.jpg',
      '/images/products/fabrics-2.jpg',
      '/images/products/fabrics-3.jpg'
    ],
    price: {
      from: 3,
      to: 25,
      currency: 'USD'
    }
  },
  'garments': {
    title: 'Ready-to-Wear Garments',
    description: 'Quality garments for retail and corporate clients. From basic t-shirts to specialized workwear, we deliver consistent quality and style.',
    features: [
      'Cut and sew manufacturing',
      'Private label services',
      'Size customization',
      'Quality stitching',
      'Fast turnaround'
    ],
    specifications: {
      'Materials': 'Cotton, Polyester, Blends',
      'Sizes': 'XS to 5XL',
      'Printing': 'Screen, digital, embroidery',
      'Lead Time': '15-30 days',
      'MOQ': '500+ pieces per style'
    },
    images: [
      '/images/products/garments-1.jpg',
      '/images/products/garments-2.jpg',
      '/images/products/garments-3.jpg'
    ],
    price: {
      from: 5,
      to: 50,
      currency: 'USD'
    }
  }
} as const

// Manufacturing Process Steps
export const PROCESS_STEPS = [
  {
    id: 'yarn',
    title: 'Premium Yarn Selection',
    description: 'We source the finest quality cotton and synthetic fibers from certified suppliers worldwide.',
    icon: 'yarn',
    step: 1
  },
  {
    id: 'weaving',
    title: 'Advanced Weaving',
    description: 'State-of-the-art looms create precise fabric structures with consistent quality and strength.',
    icon: 'weaving',
    step: 2
  },
  {
    id: 'dyeing',
    title: 'Eco-Friendly Dyeing',
    description: 'Our eco-friendly dyeing process ensures vibrant, long-lasting colors while minimizing environmental impact.',
    icon: 'dyeing',
    step: 3
  },
  {
    id: 'stitching',
    title: 'Precision Finishing',
    description: 'Expert craftsmen apply meticulous stitching and finishing techniques to create premium products.',
    icon: 'stitching',
    step: 4
  }
] as const

// Company Statistics
export const COMPANY_STATS = [
  {
    number: '35+',
    label: 'Years Experience',
    description: 'Decades of expertise in textile manufacturing'
  },
  {
    number: '500+',
    label: 'Team Members',
    description: 'Skilled professionals dedicated to quality'
  },
  {
    number: '50+',
    label: 'Countries',
    description: 'Global reach with international partnerships'
  },
  {
    number: '1000+',
    label: 'Products',
    description: 'Diverse range of premium textile products'
  }
] as const

// Why Choose Us Points
export const WHY_CHOOSE_US = [
  {
    id: 'quality',
    title: 'Uncompromising Quality',
    description: 'Every product meets international standards through rigorous quality control processes.',
    icon: 'shield-check'
  },
  {
    id: 'experience',
    title: '35+ Years Experience',
    description: 'Decades of expertise in textile manufacturing and global trade.',
    icon: 'clock'
  },
  {
    id: 'sustainability',
    title: 'Sustainable Practices',
    description: 'Eco-friendly processes and responsible sourcing for a better tomorrow.',
    icon: 'leaf'
  },
  {
    id: 'global',
    title: 'Global Reach',
    description: 'Serving customers in over 50 countries with reliable shipping and support.',
    icon: 'globe'
  },
  {
    id: 'innovation',
    title: 'Continuous Innovation',
    description: 'Investing in latest technology and processes to stay ahead of industry trends.',
    icon: 'lightbulb'
  },
  {
    id: 'service',
    title: 'Exceptional Service',
    description: 'Dedicated customer support and personalized solutions for every client.',
    icon: 'heart'
  }
] as const

// Core Values
export const CORE_VALUES = [
  {
    title: 'Quality Excellence',
    description: 'We never compromise on quality, ensuring every product meets the highest standards.',
    icon: 'star'
  },
  {
    title: 'Sustainable Innovation',
    description: 'Leading the industry with eco-friendly practices and innovative solutions.',
    icon: 'eco'
  },
  {
    title: 'Customer Focus',
    description: 'Our customers success is our success. We build lasting partnerships.',
    icon: 'users'
  },
  {
    title: 'Ethical Business',
    description: 'Operating with integrity, transparency, and respect for all stakeholders.',
    icon: 'handshake'
  }
] as const

// Social Media Links
export const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: '#',
    icon: 'linkedin'
  },
  {
    name: 'Facebook',
    href: '#',
    icon: 'facebook'
  },
  {
    name: 'Instagram',
    href: '#',
    icon: 'instagram'
  },
  {
    name: 'Twitter',
    href: '#',
    icon: 'twitter'
  }
] as const

// FAQ Data
export const FAQ_DATA = [
  {
    question: 'What is your minimum order quantity?',
    answer: 'Our MOQ varies by product type. For standard items, it typically ranges from 500-1000 pieces. We can discuss flexible options for new clients.'
  },
  {
    question: 'How long does production take?',
    answer: 'Production time depends on order size and complexity. Standard orders take 15-30 days, while custom products may require 30-45 days.'
  },
  {
    question: 'Do you provide samples?',
    answer: 'Yes, we provide samples for quality evaluation. Sample costs are refundable with confirmed orders above our MOQ.'
  },
  {
    question: 'What certifications do you have?',
    answer: 'We are ISO 9001:2015 certified, OEKO-TEX Standard 100 certified, and comply with GOTS (Global Organic Textile Standard).'
  },
  {
    question: 'Can you handle custom designs?',
    answer: 'Absolutely! We specialize in custom manufacturing and can work with your designs, specifications, and branding requirements.'
  }
] as const