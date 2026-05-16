
import { Product, Category } from './types';

export const MOCK_PRODUCTS: Product[] = [
  // --- SPORTS & GYM (High Performance) ---
  {
    id: 'sg1',
    name: 'Onyx Pro Adjustable Dumbbells',
    brand: 'Vortex Fitness',
    description: 'Precision-engineered weight system replaces 15 sets of weights. Sleek matte black finish.',
    price: 499.00,
    originalPrice: 550.00,
    category: 'Sports & Gym',
    stock: 10,
    images: ['https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&q=80&w=800'],
    rating: 4.9,
    isBestSeller: true,
    reviews: []
  },
  {
    id: 'sg2',
    name: 'Titanium Carbon Road Bike',
    brand: 'Vintage Styles Velocity',
    description: 'Ultralight frame with wireless electronic shifting and hydraulic disc brakes.',
    price: 3200.00,
    category: 'Sports & Gym',
    stock: 3,
    images: ['https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800'],
    rating: 5.0,
    reviews: []
  },
  {
    id: 'sg3',
    name: 'Zenith Performance Yoga Mat',
    brand: 'Zenith',
    description: 'Ultra-grip sustainable rubber with laser-etched alignment guides.',
    price: 120.00,
    category: 'Sports & Gym',
    stock: 40,
    images: ['https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800'],
    rating: 4.8,
    reviews: []
  },
  {
    id: 'sg4',
    name: 'Apex Smart Kettlebell',
    brand: 'Vortex Fitness',
    description: 'Digital weight tracking with haptic feedback and rep counting technology.',
    price: 180.00,
    category: 'Sports & Gym',
    stock: 15,
    images: ['https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800'],
    rating: 4.7,
    isDeal: true,
    reviews: []
  },

  // --- HOME DECOR (Luxury Living) ---
  {
    id: 'h1',
    name: 'Alabaster Curved Sofa',
    brand: 'Hearth Atelier',
    description: 'Bouclé fabric with a hand-carved oak base. A sculptural masterpiece for the living room.',
    price: 2450.00,
    category: 'Home Decor',
    stock: 2,
    images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800'],
    rating: 4.9,
    reviews: []
  },
  {
    id: 'h2',
    name: 'Obsidian Abstract Vase',
    brand: 'Hearth Atelier',
    description: 'Matte volcanic glass, hand-blown in the hills of Tuscany.',
    price: 210.00,
    category: 'Home Decor',
    stock: 20,
    images: ['https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&q=80&w=800'],
    rating: 4.6,
    reviews: []
  },
  {
    id: 'h3',
    name: 'Silk-Threaded Persian Rug',
    brand: 'Heritage',
    description: 'Intricate patterns woven with 40% real silk for an unparalleled sheen.',
    price: 1200.00,
    originalPrice: 1500.00,
    category: 'Home Decor',
    stock: 5,
    images: ['https://images.unsplash.com/photo-1576444399940-03da9e0f3938?auto=format&fit=crop&q=80&w=800'],
    rating: 4.8,
    isDeal: true,
    reviews: []
  },

  // --- ELECTRONICS ---
  {
    id: 'e1',
    name: 'Aura Studio 4 Wireless',
    brand: 'Vintage Styles Audio',
    description: 'Transparent sound dome with immersive ambient lighting.',
    price: 349.00,
    category: 'Electronics',
    stock: 12,
    images: ['https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&q=80&w=800'],
    rating: 4.9,
    isBestSeller: true,
    reviews: []
  },
  {
    id: 'e2',
    name: 'Slate Tablet Pro X',
    brand: 'Zenith',
    description: 'The world\'s thinnest tablet with a revolutionary paper-feel display.',
    price: 699.00,
    category: 'Electronics',
    stock: 15,
    images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=800'],
    rating: 4.7,
    reviews: []
  },

  // --- FASHION ---
  {
    id: 'f1',
    name: 'Linen Structured Blazer',
    brand: 'Aura Luxe',
    description: 'Tailored for a sharp, modern silhouette in premium Italian linen.',
    price: 450.00,
    category: 'Fashion',
    stock: 10,
    images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800'],
    rating: 4.8,
    isBestSeller: true,
    reviews: []
  },
  {
    id: 'f2',
    name: 'Hand-Stitched Leather Loafers',
    brand: 'Aura Luxe',
    description: 'Soft calfskin leather that molds to your foot with every step.',
    price: 320.00,
    category: 'Fashion',
    stock: 12,
    images: ['https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=800'],
    rating: 4.9,
    reviews: []
  }
];

// Dynamically generate 60 more high-quality items
const generateProducts = () => {
  const categories: Category[] = ['Electronics', 'Fashion', 'Home Decor', 'Sports & Gym', 'Beauty', 'Books'];
  const brands = ['Vintage Styles', 'Aura', 'Zenith', 'Vortex', 'Hearth', 'UrbanX'];
  
  const categoryImages: Record<Category, string[]> = {
    'Electronics': [
      'https://i.pinimg.com/736x/8c/db/e1/8cdbe123010c380e20f264a8fdd57938.jpg',
      'https://i.pinimg.com/avif/1200x/60/f0/d3/60f0d327829d14634ebc08854eb28587.avf',
      'https://i.pinimg.com/1200x/24/0d/3a/240d3ae60127425bcc99b1e5ffe7a3fd.jpg',
      'https://i.pinimg.com/736x/d1/82/e2/d182e2c371fb0a9214d7efaa86d2c0e3.jpg',
      'https://i.pinimg.com/1200x/b0/85/37/b08537ea1028fa560e0b713a9c23f6c8.jpg',
      'https://i.pinimg.com/avif/1200x/ad/f8/ed/adf8ed62aaee458a8fb5a5c3c6f33b38.avf',
      'https://i.pinimg.com/avif/736x/b0/05/de/b005defe4050da42b70f3a6295c205b7.avf',
      'https://i.pinimg.com/avif/1200x/37/a8/ae/37a8ae2095512429d5d0ffa5d8675378.avf',
      'https://i.pinimg.com/1200x/69/42/7f/69427fad3984e11c6c6071b5494df301.jpg',
      'https://i.pinimg.com/736x/49/e2/08/49e2081856713e6884fe116b673c9a4e.jpg'
    ],
    'Fashion': [
      'https://i.pinimg.com/avif/736x/81/cc/e7/81cce76bbab73f51c76516ac6d3cb0a7.avf',
      'https://i.pinimg.com/736x/b3/36/dc/b336dcbfa5262d766b8da61b13546a8e.jpg',
      'https://i.pinimg.com/736x/30/82/c2/3082c23fe5baab5bbb6d7ca2240f0751.jpg',
      'https://i.pinimg.com/1200x/d5/b2/fe/d5b2fe5621107cf8e80f58f8aad9094c.jpg',
      'https://i.pinimg.com/1200x/3e/d9/b6/3ed9b61a6b838adbed3d7813196aac43.jpg',
      'https://i.pinimg.com/736x/fb/60/27/fb6027be6482515721ab8ffcf399039f.jpg',
      'https://i.pinimg.com/736x/01/f5/bf/01f5bfcba2ec4d3ca64663548684d8a8.jpg',
      'https://i.pinimg.com/1200x/6d/5c/51/6d5c51a841f0196af85c59325e5b52c1.jpg',
      'https://i.pinimg.com/736x/23/3a/55/233a5547313606f6193b2b56ae33e326.jpg'
    ],
    'Home Decor': [
      'https://i.pinimg.com/1200x/4e/76/6f/4e766feaaa73694ab690dc2243926fd9.jpg',
      'https://i.pinimg.com/736x/fa/23/00/fa230053569fa66731a5bbdcf7cc2df7.jpg',
      'https://i.pinimg.com/avif/736x/7b/5a/34/7b5a3465d0ec30e8dd1f3d49e0dfe66a.avf',
      'https://i.pinimg.com/736x/94/21/59/942159ed3b144910ddaf66bb1daf6d4a.jpg',
      'https://i.pinimg.com/1200x/35/79/32/3579325427711c17dc9cd13cbdae61b6.jpg',
      'https://i.pinimg.com/avif/736x/f1/99/f4/f199f41e44a45c572722e111cc64d06a.avf',
      'https://i.pinimg.com/736x/70/4d/c7/704dc76fc36b36cf82fa6654ed1ffe43.jpg',
      'https://i.pinimg.com/avif/1200x/35/d3/63/35d36336fa7ca2b3941cc8b5eb3a46e3.avf',
      'https://i.pinimg.com/736x/6c/66/45/6c6645b49e2953c0905440ff87041190.jpg',
      'https://i.pinimg.com/avif/1200x/30/6d/9d/306d9d123c4caaa6d1672c47f30db814.avf',
      'https://i.pinimg.com/736x/f8/f5/e6/f8f5e637912f300c77a5d73179007538.jpg'
    ],
    'Sports & Gym': [
      'https://i.pinimg.com/1200x/2a/be/9b/2abe9b54b68e49881c4b2610716469ed.jpg',
      'https://i.pinimg.com/736x/40/1c/f4/401cf485992e5447db6032d217f42d4d.jpg',
      'https://i.pinimg.com/736x/16/e7/7e/16e77ef13ed85a8220fe657a0ea41d57.jpg',
      'https://i.pinimg.com/736x/99/62/1d/99621d22dcf2b65c3b7ca8175d3a9f2c.jpg',
      'https://i.pinimg.com/736x/c4/1b/0b/c41b0b38ed01a57a18b4d24a5c827279.jpg',
      'https://i.pinimg.com/avif/736x/56/71/32/567132eacdcce7c19ae8646fbe142ff9.avf',
      'https://i.pinimg.com/1200x/ce/ed/3b/ceed3b95b6a35cd2ee300e364f4ab3a0.jpg',
      'https://i.pinimg.com/736x/3f/56/de/3f56de64e21970abd7cee8d41c76fe33.jpg',
      'https://i.pinimg.com/1200x/c1/b9/4c/c1b94c6090788332490b341701cb6d59.jpg',
      'https://i.pinimg.com/736x/1d/cc/db/1dccdbaa14f427ec7d51032bc24233aa.jpg'
    ],
    'Beauty': [
      'https://i.pinimg.com/avif/1200x/40/cf/4e/40cf4efd60de15c3a6821d0584594376.avf',
      'https://i.pinimg.com/736x/a1/15/9f/a1159f55aa464036efa11eb1d408ca15.jpg',
      'https://i.pinimg.com/1200x/fb/d4/c1/fbd4c151e80f8b3a6cd12c8c20d6f162.jpg',
      'https://i.pinimg.com/avif/1200x/1a/3b/3e/1a3b3e90930b0fdcf531c5617c4f30d9.avf',
      'https://i.pinimg.com/736x/30/4e/14/304e14e5b573a3517c79d921e2964ae4.jpg',
      'https://i.pinimg.com/736x/1d/7f/87/1d7f877dd5b43af7eef396c670cbd521.jpg',
      'https://i.pinimg.com/avif/1200x/b3/16/26/b316266e1a0f4222a1d41e746ff3e6f5.avf',
      'https://i.pinimg.com/avif/736x/6d/52/90/6d529043fc13a8efc5e6e48ff0ca77e3.avf',
      'https://i.pinimg.com/736x/86/e6/db/86e6db32ab7e659fe02f2b3b666fd8b3.jpg'
    ],
    'Books': [
      'https://i.pinimg.com/avif/1200x/a0/50/40/a050401a6437cba929b52f0d5eb1438e.avf',
      'https://i.pinimg.com/1200x/e5/f4/a8/e5f4a8646766ce4a217f59ce1f686da8.jpg',
      'https://i.pinimg.com/736x/c7/db/4b/c7db4b0049b6eeef5b4f8c5622d6c44f.jpg',
      'https://i.pinimg.com/1200x/ec/ce/2f/ecce2faee75bccf5d83dfcc61ffe6c2d.jpg',
      'https://i.pinimg.com/1200x/c2/99/d8/c299d85efbd973060db11185ccd30fc1.jpg',
      'https://i.pinimg.com/736x/4a/dc/ac/4adcacd4e0434a0ce8a5b9ae731c559f.jpg',
      'https://i.pinimg.com/736x/a5/2d/b4/a52db4d6bcd6d84fe9970e42da58dee7.jpg',
      'https://i.pinimg.com/1200x/d0/1b/9f/d01b9f9be1ebbb6f757ca729519a0f4c.jpg',
      'https://i.pinimg.com/1200x/e5/6e/57/e56e57fef8b20ea97172d3bedff6d8ae.jpg',
      'https://i.pinimg.com/736x/ce/6a/df/ce6adf95ad712731941bfaf7a11bdb94.jpg'
    ],
    'All': [],
    'Lifestyle': [
      'https://images.unsplash.com/photo-1511140593278-555bc83c8c0f?auto=format&fit=crop&q=80&w=800'
    ]
  };

  const extra: Product[] = [];

  for(let i=1; i<=60; i++) {
    const cat = categories[i % categories.length];
    const brand = brands[i % brands.length];
    const categoryImgs = categoryImages[cat] || categoryImages['Lifestyle'];
    const imgUrl = categoryImgs[i % categoryImgs.length];

    extra.push({
      id: `ext_${i}`,
      name: `${brand} Elite ${cat} Object ${i}`,
      brand: brand,
      description: `A masterfully crafted ${cat} essential designed for high-performance and aesthetic longevity.`,
      price: Math.floor(Math.random() * 800) + 40,
      category: cat,
      stock: Math.floor(Math.random() * 50) + 5,
      images: [imgUrl],
      rating: 4.0 + (Math.random() * 1.0),
      reviews: []
    });
  }
  return extra;
};

export const ALL_PRODUCTS = [...MOCK_PRODUCTS, ...generateProducts()];

export const CATEGORIES: Category[] = [
  'All', 
  'Electronics', 
  'Fashion', 
  'Home Decor', 
  'Sports & Gym', 
  'Beauty', 
  'Books'
];
