
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <span className="text-2xl font-light tracking-tighter text-gray-900 group-hover:text-indigo-600 transition-colors">
              Vintage <span className="italic font-serif">Styles</span>
            </span>
            <p className="mt-6 text-gray-500 leading-relaxed">
              Redefining the shopping experience through curated luxury and technological innovation.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Collections</h4>
            <ul className="space-y-4 text-gray-500">
              <li><button className="hover:text-blue-600 transition-colors">Electronics</button></li>
              <li><button className="hover:text-blue-600 transition-colors">Fashion</button></li>
              <li><button className="hover:text-blue-600 transition-colors">Home Decor</button></li>
              <li><button className="hover:text-blue-600 transition-colors">New Arrivals</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Support</h4>
            <ul className="space-y-4 text-gray-500">
              <li><button className="hover:text-blue-600 transition-colors">Shipping Policy</button></li>
              <li><button className="hover:text-blue-600 transition-colors">Returns & Refunds</button></li>
              <li><button className="hover:text-blue-600 transition-colors">Privacy Policy</button></li>
              <li><button className="hover:text-blue-600 transition-colors">Contact Us</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Connect</h4>
            <div className="flex space-x-4">
              {['Twitter', 'Instagram', 'Dribbble', 'LinkedIn'].map((platform) => (
                <button 
                  key={platform}
                  className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-all"
                  title={platform}
                >
                  <span className="sr-only">{platform}</span>
                  <div className="w-5 h-5 bg-current opacity-50 rounded-sm"></div>
                </button>
              ))}
            </div>
            <p className="mt-6 text-sm text-gray-400">© 2024 Vintage Styles Inc. All rights reserved.</p>
          </div>
        </div>
        <div className="border-t border-gray-50 pt-10 text-center">
          <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Crafted with Vintage Core Design System</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
