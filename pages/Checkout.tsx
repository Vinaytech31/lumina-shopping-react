
import React, { useState } from 'react';
import { CartItem } from '../types';

interface CheckoutProps {
  cart: CartItem[];
  onComplete: (address: string) => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cart, onComplete }) => {
  const [address, setAddress] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      onComplete(address);
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <div className="mb-12">
        <span className="text-indigo-600 text-[10px] font-bold uppercase tracking-[0.5em] mb-2 block">Secure Payment</span>
        <h1 className="text-4xl font-light text-gray-900 tracking-tighter">Final Review</h1>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <form onSubmit={handleSubmit} className="space-y-12">
          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-8 border-b border-gray-50 pb-4">Shipping Information</h2>
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="Full Name" 
                required
                className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-1 focus:ring-indigo-600/30 transition-all outline-none text-sm placeholder:text-gray-300"
              />
              <input 
                type="text" 
                placeholder="Street Address" 
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-1 focus:ring-indigo-600/30 transition-all outline-none text-sm placeholder:text-gray-300"
              />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="City" required className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl outline-none text-sm placeholder:text-gray-300" />
                <input type="text" placeholder="Postal Code" required className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl outline-none text-sm placeholder:text-gray-300" />
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-8 border-b border-gray-50 pb-4">Payment Details</h2>
            <div className="p-8 bg-indigo-50/50 rounded-[2.5rem] border border-indigo-100 flex flex-col items-center">
              <div className="flex items-center space-x-3 text-indigo-600 font-bold text-[10px] uppercase tracking-widest mb-8">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Stripe Secure Gateway</span>
              </div>
              <div className="w-full space-y-4">
                <input 
                  type="text" 
                  placeholder="Card Number (0000 0000 0000 0000)" 
                  className="w-full px-6 py-4 bg-white border-none rounded-2xl outline-none text-sm shadow-sm placeholder:text-gray-300"
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="MM/YY" className="w-full px-6 py-4 bg-white border-none rounded-2xl outline-none text-sm shadow-sm placeholder:text-gray-300" required />
                  <input type="text" placeholder="CVC" className="w-full px-6 py-4 bg-white border-none rounded-2xl outline-none text-sm shadow-sm placeholder:text-gray-300" required />
                </div>
              </div>
            </div>
          </section>

          <button 
            type="submit" 
            disabled={isProcessing}
            className={`w-full py-6 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-[0.4em] rounded-full transition-all shadow-2xl flex items-center justify-center space-x-3 ${isProcessing ? 'opacity-70 cursor-not-allowed' : 'hover:bg-indigo-600 animate-pulse-slow ml-0'}`}
          >
            {isProcessing ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Curating Order...</span>
              </>
            ) : (
              <span>Finalize Order (${total.toLocaleString()})</span>
            )}
          </button>
        </form>

        <div className="bg-gray-50/50 p-10 rounded-[3rem] h-fit border border-gray-50">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-8">Items in Atelier Bag</h2>
          <div className="space-y-6 max-h-[500px] overflow-y-auto pr-4 no-scrollbar">
            {cart.map(item => (
              <div key={item.id} className="flex space-x-6 items-center">
                <div className="w-24 h-24 bg-white rounded-2xl overflow-hidden flex-shrink-0 border border-gray-100 p-1 group">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover rounded-xl group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-grow">
                  <h4 className="font-light text-gray-900 text-base">{item.name}</h4>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Quantity: {item.quantity}</p>
                  <p className="font-light text-indigo-600 text-base mt-2">${(item.price * item.quantity).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 pt-10 border-t border-gray-100 space-y-3">
            <div className="flex justify-between text-gray-400 text-[10px] font-bold uppercase tracking-widest">
              <span>Subtotal</span>
              <span className="text-gray-900">${total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-gray-400 text-[10px] font-bold uppercase tracking-widest">
              <span>Shipping</span>
              <span className="text-indigo-600">COMPLIMENTARY</span>
            </div>
            <div className="flex justify-between text-gray-900 font-light text-2xl pt-4 border-t border-gray-50 mt-4">
              <span className="tracking-tighter">Total Due</span>
              <span className="text-3xl">${total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
