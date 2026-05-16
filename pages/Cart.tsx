
import React from 'react';
import { CartItem } from '../types';

interface CartProps {
  cart: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

const Cart: React.FC<CartProps> = ({ cart, onUpdateQty, onRemove, onCheckout }) => {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 25;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="mb-8 flex justify-center">
          <div className="p-10 bg-gray-50 rounded-full animate-float">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
        </div>
        <h2 className="text-3xl font-light text-gray-900 mb-4 tracking-tighter">Your bag is empty</h2>
        <p className="text-gray-500 max-w-md mx-auto mb-10 text-lg font-light leading-relaxed">
          Looks like you haven't added anything to your cart yet. Explore our curated collections to find your next favorite piece.
        </p>
        <button 
          onClick={() => window.location.hash = 'shop'} // Simple hack for demo
          className="px-12 py-5 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-indigo-600 transition-all shadow-2xl"
        >
          Explore the Shop
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <div className="mb-12">
        <span className="text-indigo-600 text-[10px] font-bold uppercase tracking-[0.5em] mb-2 block">Checkout Journey</span>
        <h1 className="text-4xl font-light text-gray-900 tracking-tighter">Shopping Bag</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Items */}
        <div className="lg:col-span-2 space-y-8">
          {cart.map((item) => (
            <div key={item.id} className="flex flex-col sm:flex-row gap-6 p-6 bg-white rounded-[2rem] border border-gray-50 shadow-sm transition-all hover:shadow-xl group">
              <div className="w-32 h-32 flex-shrink-0 bg-gray-50 rounded-2xl overflow-hidden img-hover-zoom">
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-light text-gray-900 group-hover:text-indigo-600 transition-colors">{item.name}</h3>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="text-gray-300 hover:text-red-500 transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                  <p className="text-indigo-600 text-[9px] font-bold uppercase tracking-widest mt-1">{item.category}</p>
                </div>
                <div className="flex justify-between items-end mt-4">
                  <div className="flex items-center space-x-4 bg-gray-50 p-1.5 rounded-full">
                    <button 
                      onClick={() => onUpdateQty(item.id, -1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-gray-100 hover:bg-gray-100 transition-colors text-xs"
                    >
                      -
                    </button>
                    <span className="font-bold w-4 text-center text-xs">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQty(item.id, 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-gray-100 hover:bg-gray-100 transition-colors text-xs"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-xl font-light text-gray-900">${(item.price * item.quantity).toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-2xl shadow-indigo-100/20 sticky top-24">
            <h2 className="text-xl font-light text-gray-900 mb-8 tracking-tight">Order Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-500 text-xs font-medium uppercase tracking-widest">
                <span>Subtotal</span>
                <span className="text-gray-900">${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-500 text-xs font-medium uppercase tracking-widest">
                <span>Shipping</span>
                <span className="text-indigo-600 font-bold">{shipping === 0 ? 'COMPLIMENTARY' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="border-t border-gray-50 pt-6 mt-6 flex justify-between items-end">
                <span className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em]">Total</span>
                <span className="text-3xl font-light text-gray-900">${total.toLocaleString()}</span>
              </div>
            </div>

            <button 
              onClick={onCheckout}
              className="w-full py-5 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-[0.3em] rounded-full hover:bg-indigo-600 shadow-xl shadow-indigo-100 transition-all flex items-center justify-center space-x-3 mb-8"
            >
              <span>Secure Checkout</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>

            <div className="flex items-center justify-center space-x-6 opacity-40 grayscale">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-3" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
