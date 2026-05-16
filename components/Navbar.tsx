
import React, { useState } from 'react';
import { User, Role, Category } from '../types';
import { CATEGORIES } from '../constants.tsx';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  cartCount: number;
  user: User | null;
  onCategorySelect?: (cat: Category) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  activePage, 
  setActivePage, 
  cartCount, 
  user, 
  onCategorySelect,
  searchQuery,
  setSearchQuery
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Bar: Brand & Utilities */}
      <div className="bg-white border-b border-gray-100 px-6 lg:px-12 py-4">
        <div className="max-w-[1600px] mx-auto flex justify-between items-center">
          <div 
            className="flex items-center cursor-pointer space-x-4 group" 
            onClick={() => setActivePage('home')}
          >
            <div className="w-12 h-12 rounded-2xl overflow-hidden border border-gray-100 p-1 group-hover:rotate-6 transition-transform shadow-xl">
              <img src="https://i.pinimg.com/736x/86/6a/ea/866aea27dee7cb02470771f4697f5390.jpg" alt="Logo" className="w-full h-full object-cover rounded-xl" />
            </div>
            <span className="text-2xl font-light tracking-[-0.05em] text-gray-900 group-hover:text-indigo-600 transition-colors">
              Vintage <span className="italic font-serif">Styles</span>
            </span>
          </div>

          <div className="hidden lg:flex flex-grow max-w-2xl px-12">
            <div className="relative w-full group">
              <input 
                type="text" 
                placeholder="Search the Atelier..." 
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activePage !== 'shop' && e.target.value.trim() !== '') {
                    setActivePage('shop');
                  }
                }}
                className="w-full bg-gray-50 border border-gray-100 rounded-full px-6 py-2 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all"
              />
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 absolute right-4 top-2.5 text-gray-400 group-hover:text-indigo-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <button 
              onClick={() => setActivePage('cart')}
              className="relative group p-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700 group-hover:text-indigo-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-indigo-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {user ? (
              <button 
                onClick={() => setActivePage('profile')}
                className="flex items-center space-x-2 group"
              >
                <div className="w-8 h-8 rounded-full border border-gray-200 overflow-hidden group-hover:border-indigo-600 transition-colors">
                  <img src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff`} className="w-full h-full object-cover" alt="User" />
                </div>
              </button>
            ) : (
              <button 
                onClick={() => setActivePage('login')}
                className="text-[10px] font-bold uppercase tracking-widest text-gray-900 border-b border-gray-900 pb-0.5 hover:text-indigo-600 hover:border-indigo-600 transition-all"
              >
                Join / Sign In
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar: Department Navigation */}
      <div className="bg-white/90 backdrop-blur-md border-b border-gray-50 overflow-x-auto no-scrollbar shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-center space-x-12 h-12">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => {
                  setActivePage('shop');
                  onCategorySelect?.(cat);
                }}
                className={`text-[9px] font-bold uppercase tracking-[0.2em] whitespace-nowrap transition-all hover:text-indigo-600 relative group`}
              >
                {cat}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all group-hover:w-full"></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
