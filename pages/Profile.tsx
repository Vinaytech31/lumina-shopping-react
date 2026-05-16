
import React from 'react';
import { User, Order } from '../types';

interface ProfileProps {
  user: User | null;
  orders: Order[];
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, orders, onLogout }) => {
  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <div className="flex flex-col lg:flex-row justify-between items-center gap-10 mb-20 bg-gray-50/50 p-12 rounded-[3.5rem] border border-gray-50">
        <div className="flex items-center space-x-8">
          <div className="relative group">
            <img 
              src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff`} 
              alt={user.name} 
              className="w-28 h-28 rounded-[2.5rem] shadow-2xl group-hover:rotate-6 transition-transform duration-500 border-4 border-white"
            />
            <div className="absolute -bottom-2 -right-2 bg-indigo-600 text-white p-2 rounded-xl shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.827z" />
              </svg>
            </div>
          </div>
          <div>
            <span className="text-indigo-600 font-bold uppercase tracking-[0.4em] text-[9px] mb-2 block">Curator Profile</span>
            <h1 className="text-4xl font-light text-gray-900 tracking-tighter">{user.name}</h1>
            <p className="text-gray-400 font-light italic">{user.email}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="px-5 py-2 bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase tracking-widest rounded-full border border-indigo-100">
            {user.role} Member
          </div>
          <button 
            onClick={onLogout}
            className="px-8 py-3 bg-white border border-red-50 text-red-500 text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-red-500 hover:text-white transition-all shadow-sm"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2">
          <div className="mb-10 flex justify-between items-end">
            <div>
              <span className="text-gray-400 font-bold uppercase tracking-[0.3em] text-[9px] mb-2 block">Acquisition Record</span>
              <h2 className="text-2xl font-light text-gray-900 tracking-tight">Purchase History</h2>
            </div>
          </div>
          
          {orders.length > 0 ? (
            <div className="space-y-8">
              {orders.map(order => (
                <div key={order.id} className="bg-white p-10 rounded-[3rem] border border-gray-50 shadow-sm hover:shadow-2xl transition-all group">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-6">
                    <div className="space-y-1">
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-none">Order Reference</p>
                      <p className="font-mono text-gray-900 font-medium tracking-tight">#{order.id.toUpperCase()}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-none">Manifest Date</p>
                      <p className="text-gray-900 font-medium">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="px-5 py-2 bg-green-50 text-green-700 text-[9px] font-bold uppercase tracking-widest rounded-full border border-green-100">
                      {order.status}
                    </div>
                  </div>
                  <div className="flex -space-x-4 mb-8">
                    {order.items.slice(0, 5).map((item, idx) => (
                      <div key={idx} className="w-16 h-16 rounded-2xl border-4 border-white bg-gray-50 overflow-hidden shadow-sm group-hover:-translate-y-2 transition-transform duration-500" style={{ transitionDelay: `${idx * 50}ms` }}>
                        <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                    ))}
                    {order.items.length > 5 && (
                      <div className="w-16 h-16 rounded-2xl border-4 border-white bg-indigo-50 flex items-center justify-center text-[10px] font-bold text-indigo-600 shadow-sm">
                        +{order.items.length - 5}
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between items-center pt-8 border-t border-gray-50">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Delivering to <span className="text-gray-900 ml-2">{order.shippingAddress}</span></p>
                    <p className="text-2xl font-light text-gray-900">${order.totalAmount.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-50/50 p-20 rounded-[3rem] text-center border border-dashed border-gray-200">
              <p className="text-gray-400 font-light italic">Your acquisition record is currently empty.</p>
              <button 
                onClick={() => window.location.hash = 'shop'}
                className="mt-8 text-indigo-600 font-bold uppercase tracking-widest text-[10px] border-b-2 border-indigo-600 pb-1"
              >
                Browse the Collections
              </button>
            </div>
          )}
        </div>

        <div className="space-y-10">
          <div className="bg-white p-10 rounded-[3rem] border border-gray-50 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-8 pb-4 border-b border-gray-50 text-center">Security Atelier</h3>
            <button className="w-full text-left px-4 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-indigo-600 hover:bg-gray-50 rounded-2xl transition-all mb-4 flex justify-between items-center group">
              <span>Revise Credentials</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <button className="w-full text-left px-4 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-indigo-600 hover:bg-gray-50 rounded-2xl transition-all flex justify-between items-center group">
              <span>Vault Authentication</span>
              <span className="text-[8px] bg-gray-100 text-gray-400 px-3 py-1 rounded-full uppercase">Standard</span>
            </button>
          </div>

          <div className="bg-gray-900 p-10 rounded-[3rem] text-white shadow-2xl shadow-indigo-100/30 overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/20 blur-3xl group-hover:bg-indigo-600/40 transition-all duration-700"></div>
            <h3 className="text-xl font-light mb-4 relative z-10 tracking-tight">Vintage Styles <span className="italic font-serif">Elite</span></h3>
            <p className="text-gray-400 text-xs mb-10 leading-relaxed font-light relative z-10 uppercase tracking-widest">Elevate your experience with bespoke services and complimentary logistics.</p>
            <button className="w-full py-4 bg-white text-gray-900 text-[10px] font-bold uppercase tracking-[0.3em] rounded-full hover:bg-indigo-600 hover:text-white transition-all relative z-10">
              Upgrade Status
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
