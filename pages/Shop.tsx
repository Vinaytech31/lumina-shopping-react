
import React, { useState, useMemo, useEffect } from 'react';
import { Product, Category } from '../types';
import { CATEGORIES } from '../constants.tsx';

interface ShopProps {
  products: Product[];
  onAddToCart: (p: Product) => void;
  onProductClick: (id: string) => void;
  initialCategory?: Category;
  searchQuery?: string;
}

const Shop: React.FC<ShopProps> = ({ 
  products, 
  onAddToCart, 
  onProductClick, 
  initialCategory = 'All',
  searchQuery = ''
}) => {
  const [selectedCategory, setSelectedCategory] = useState<Category>(initialCategory);
  const [sortBy, setSortBy] = useState<'featured' | 'low-high' | 'high-low'>('featured');

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    let items = products;
    
    // Filter by Category
    if (selectedCategory !== 'All') {
      items = items.filter(p => p.category === selectedCategory);
    }

    // Filter by Search Query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      items = items.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.brand?.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      );
    }

    // Sort
    if (sortBy === 'low-high') return [...items].sort((a, b) => a.price - b.price);
    if (sortBy === 'high-low') return [...items].sort((a, b) => b.price - a.price);
    return items;
  }, [products, selectedCategory, sortBy, searchQuery]);

  return (
    <div className="bg-white min-h-screen pt-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-indigo-600 text-[10px] font-bold uppercase tracking-[0.5em] mb-4 block">The Collections</span>
          <h1 className="text-5xl font-light text-gray-900 tracking-tighter">
            {selectedCategory === 'All' ? 'Curated Catalog' : `The ${selectedCategory} Atelier`}
          </h1>
          <div className="w-16 h-0.5 bg-indigo-600 mx-auto mt-6"></div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-20 border-b border-gray-100 pb-12">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-[10px] font-bold uppercase tracking-widest transition-all relative ${
                  selectedCategory === cat ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-900'
                }`}
              >
                {cat}
                {selectedCategory === cat && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-indigo-600"></span>}
              </button>
            ))}
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-[10px] uppercase font-bold text-gray-400">Sort By</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-[10px] font-bold uppercase tracking-widest bg-gray-50 border border-gray-100 rounded-full px-4 py-2 focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16 pb-32">
          {filteredProducts.map(product => (
            <div 
              key={product.id} 
              className="group cursor-pointer flex flex-col h-full"
              onClick={() => onProductClick(product.id)}
            >
              <div className="aspect-[3/4] bg-gray-50 rounded-[2.5rem] overflow-hidden mb-6 relative">
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  className="w-full h-full object-cover grayscale-[0.1] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                />
                <button 
                  onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
                  className="absolute bottom-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-2xl opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all hover:bg-indigo-600 hover:text-white"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                {product.isDeal && (
                  <span className="absolute top-6 left-6 px-4 py-1.5 bg-indigo-600/90 backdrop-blur-md text-white text-[8px] font-bold uppercase tracking-widest rounded-full">
                    Atelier Deal
                  </span>
                )}
              </div>
              <div className="px-4 flex-grow">
                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-1">{product.brand}</p>
                <h3 className="text-sm text-gray-900 font-medium mb-1 line-clamp-1 group-hover:text-indigo-600 transition-colors">{product.name}</h3>
                <p className="text-lg font-light text-indigo-600">${product.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
