import React from 'react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onAddToCart }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Images */}
        <div className="space-y-6">
          <div className="aspect-[4/5] bg-gray-50 rounded-[3rem] overflow-hidden border border-gray-50 shadow-2xl group">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.concat(product.images, product.images, product.images).slice(0, 4).map((img, i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-gray-50 cursor-pointer hover:border-indigo-600 transition-all opacity-60 hover:opacity-100">
                <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center">
          <div className="mb-12">
            <span className="text-indigo-600 font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">{product.category}</span>
            <h1 className="text-5xl font-light text-gray-900 mb-6 tracking-tighter leading-tight">{product.name}</h1>
            <div className="flex items-center space-x-6 mb-8">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`h-4 w-4 fill-current ${i < Math.floor(product.rating) ? 'text-amber-400' : 'text-gray-200'}`} viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-gray-400 text-xs font-bold uppercase tracking-widest leading-none pt-1">{product.reviews.length} reviews</span>
            </div>
            <p className="text-4xl font-light text-indigo-600 tracking-tight">${product.price.toLocaleString()}</p>
          </div>

          <div className="border-t border-gray-50 pt-10 mb-12">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-6">The Selection</h3>
            <p className="text-gray-500 leading-relaxed text-lg font-light mb-10 italic">
              "{product.description}"
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              <li className="flex items-center text-gray-500 text-xs font-medium uppercase tracking-widest">
                <svg className="h-4 w-4 text-indigo-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Artisanal Finish
              </li>
              <li className="flex items-center text-gray-500 text-xs font-medium uppercase tracking-widest">
                <svg className="h-4 w-4 text-indigo-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Global Curation
              </li>
            </ul>
          </div>

          <div className="flex items-center space-x-6">
            <button
              onClick={() => onAddToCart(product)}
              className="flex-grow py-5 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-[0.4em] rounded-full hover:bg-indigo-600 transition-all shadow-2xl shadow-indigo-100/50"
            >
              Acquire Item
            </button>
            <button className="w-14 h-14 border border-gray-100 text-gray-900 rounded-full hover:bg-gray-50 transition-colors flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Reviews Section */}
      <div className="mt-32 border-t border-gray-50 pt-20">
        <div className="mb-12">
          <span className="text-gray-400 font-bold uppercase tracking-[0.3em] text-[10px] mb-2 block">Voices of the Salon</span>
          <h2 className="text-3xl font-light text-gray-900 tracking-tight">Client Impressions</h2>
        </div>

        {product.reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {product.reviews.map(review => (
              <div key={review.id} className="p-10 bg-gray-50/50 rounded-[2.5rem] border border-gray-50 shadow-sm hover:shadow-xl transition-all group">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center">
                    <div className="h-12 w-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-xs font-bold mr-4 shadow-lg shadow-indigo-100 group-hover:rotate-3 transition-transform">
                      {review.userName.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm tracking-tight">{review.userName}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex space-x-0.5">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`h-3 w-3 ${i < review.rating ? 'text-indigo-600' : 'text-gray-200'} fill-current`} viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="text-gray-500 font-light italic leading-relaxed">
                  "{review.comment}"
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-gray-50/50 p-16 rounded-[3rem] text-center border border-dashed border-gray-200">
            <p className="text-gray-400 font-light italic italic">The record of impressions is currently vacant. Your perspective would be most welcome.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
