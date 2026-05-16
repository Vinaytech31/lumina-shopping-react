
import React from 'react';
import { ALL_PRODUCTS } from '../constants.tsx';
import { Category } from '../types';

interface HomeProps {
  onShopNow: (cat?: Category) => void;
  onProductClick: (id: string) => void;
}

const Home: React.FC<HomeProps> = ({ onShopNow, onProductClick }) => {
  const trending = ALL_PRODUCTS.filter(p => p.isBestSeller).slice(0, 4);

  return (
    <div className="bg-white">
      {/* 1. Master Hero: Atmosphere */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2070" 
            className="w-full h-full object-cover"
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full text-white">
          <div className="max-w-xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.6em] mb-6 block">Curated Excellence</span>
            <h1 className="text-6xl md:text-8xl font-light mb-8 leading-[0.9] tracking-tighter">
              The Art of <br/><span className="italic font-serif">Everyday</span>
            </h1>
            <p className="text-lg font-light text-white/80 mb-10 max-w-sm leading-relaxed">
              Explore our multi-disciplinary collection ranging from high-performance tech to artisanal living spaces.
            </p>
            <div className="flex space-x-4">
              <button 
                onClick={() => onShopNow('All')}
                className="px-10 py-4 bg-white text-gray-900 text-[10px] font-bold uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all rounded-full shadow-2xl"
              >
                Enter the Shop
              </button>
              <button 
                onClick={() => onShopNow('Sports & Gym')}
                className="px-10 py-4 bg-transparent border border-white text-white text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-gray-900 transition-all rounded-full"
              >
                Performance Edit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Department Portal Grid */}
      <section className="py-24 max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-light text-gray-900 tracking-tight">Explore the Ateliers</h2>
          <div className="w-12 h-0.5 bg-indigo-600 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Tile 1: Electronics */}
          <div className="group relative h-[450px] rounded-[2rem] overflow-hidden cursor-pointer" onClick={() => onShopNow('Electronics')}>
            <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Tech" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-white text-2xl font-light mb-2">Tech Suite</h3>
              <p className="text-white/60 text-[9px] uppercase tracking-widest font-bold">Lumina Digital Experience</p>
            </div>
          </div>

          {/* Tile 2: Fashion */}
          <div className="group relative h-[450px] rounded-[2rem] overflow-hidden cursor-pointer" onClick={() => onShopNow('Fashion')}>
            <img src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Fashion" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-white text-2xl font-light mb-2">Modern Wardrobe</h3>
              <p className="text-white/60 text-[9px] uppercase tracking-widest font-bold">The Essential Edit</p>
            </div>
          </div>

          {/* Tile 3: Sports & Gym */}
          <div className="group relative h-[450px] rounded-[2rem] overflow-hidden cursor-pointer" onClick={() => onShopNow('Sports & Gym')}>
            <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Gym" />
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/60 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-white text-2xl font-light mb-2">Performance</h3>
              <p className="text-white/60 text-[9px] uppercase tracking-widest font-bold">Gym & Sports Tech</p>
            </div>
          </div>

          {/* Tile 4: Home Decor */}
          <div className="group relative h-[450px] rounded-[2rem] overflow-hidden cursor-pointer" onClick={() => onShopNow('Home Decor')}>
            <img src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Decor" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-white text-2xl font-light mb-2">Living Space</h3>
              <p className="text-white/60 text-[9px] uppercase tracking-widest font-bold">Artisanal Decor</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Trending Slider */}
      <section className="py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16 flex justify-between items-end">
          <div>
            <span className="text-indigo-600 text-[9px] font-bold uppercase tracking-[0.4em] mb-2 block">Curated Selection</span>
            <h2 className="text-4xl font-light tracking-tighter">Trending Collections</h2>
          </div>
          <button onClick={() => onShopNow('All')} className="text-[10px] font-bold uppercase tracking-widest border-b-2 border-indigo-600 pb-1">View Entire Catalog</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6 lg:px-12 max-w-[1600px] mx-auto">
          {trending.map(product => (
            <div 
              key={product.id} 
              className="group cursor-pointer bg-white p-4 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-500"
              onClick={() => onProductClick(product.id)}
            >
              <div className="aspect-square rounded-[2rem] overflow-hidden mb-6 relative">
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 left-4">
                  {product.isBestSeller && <span className="bg-indigo-600 text-white text-[8px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">Best Seller</span>}
                </div>
              </div>
              <div className="px-2">
                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-1">{product.brand}</p>
                <h3 className="text-sm font-medium text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors line-clamp-1">{product.name}</h3>
                <p className="text-lg font-light text-indigo-600">${product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Brand Ethos Block */}
      <section className="py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Performance" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-indigo-600 rounded-[2rem] p-8 text-white hidden md:flex flex-col justify-end shadow-2xl animate-bounce-slow">
                <p className="text-3xl font-serif italic mb-4">Elite Grade</p>
                <p className="text-[9px] uppercase tracking-widest leading-loose">Sustainability & Performance in Every Fiber</p>
              </div>
            </div>
            <div>
              <span className="text-indigo-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-6 block">Our Performance Standard</span>
              <h2 className="text-5xl font-light text-gray-900 mb-8 leading-tight tracking-tighter">Gear Designed for <br/>Infinite Motion</h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-10 font-light">
                From our medical-grade gym equipment to our carbon-fiber cycling tech, we believe the tools you use define the results you achieve. Explore the new Sports & Gym atelier today.
              </p>
              <button 
                onClick={() => onShopNow('Sports & Gym')}
                className="px-12 py-5 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-widest hover:bg-indigo-600 transition-all rounded-full"
              >
                Shop Sports & Gym
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
