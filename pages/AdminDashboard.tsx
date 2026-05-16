
import React, { useState } from 'react';
import { Product, Order, Category } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { CATEGORIES } from '../constants.tsx';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  setProducts: (products: Product[]) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ products, orders, setProducts }) => {
  const [activeTab, setActiveTab] = useState<'stats' | 'inventory'>('stats');
  
  // Stats
  const totalRevenue = orders.reduce((acc, o) => acc + o.totalAmount, 0);
  const totalSales = orders.length;
  
  const chartData = [
    { name: 'Jan', sales: 400 },
    { name: 'Feb', sales: 300 },
    { name: 'Mar', sales: 600 },
    { name: 'Apr', sales: 800 },
    { name: 'May', sales: 500 },
    { name: 'Jun', sales: totalRevenue > 0 ? Math.floor(totalRevenue / 10) : 200 },
  ];

  const handleUpdateStock = (id: string, newStock: number) => {
    const updated = products.map(p => p.id === id ? { ...p, stock: Math.max(0, newStock) } : p);
    setProducts(updated);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 mb-16 px-6">
        <div>
          <span className="text-indigo-600 text-[10px] font-bold uppercase tracking-[0.5em] mb-3 block text-center lg:text-left">Atelier Control</span>
          <h1 className="text-5xl font-light text-gray-900 tracking-tighter">Command Center</h1>
        </div>
        <div className="flex p-1.5 bg-gray-50 rounded-2xl border border-gray-100 self-center lg:self-auto">
          <button 
            onClick={() => setActiveTab('stats')}
            className={`px-8 py-2.5 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all ${activeTab === 'stats' ? 'bg-white text-indigo-600 shadow-xl' : 'text-gray-400 hover:text-gray-900'}`}
          >
            Insights
          </button>
          <button 
            onClick={() => setActiveTab('inventory')}
            className={`px-8 py-2.5 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all ${activeTab === 'inventory' ? 'bg-white text-indigo-600 shadow-xl' : 'text-gray-400 hover:text-gray-900'}`}
          >
            Inventory
          </button>
        </div>
      </div>

      {activeTab === 'stats' ? (
        <div className="space-y-12">
          {/* Quick Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, change: '+12.5%', color: 'text-indigo-600' },
              { label: 'Total Sales', value: totalSales, change: '5 Pending', color: 'text-emerald-500' },
              { label: 'Inventory Units', value: products.reduce((acc, p) => acc + p.stock, 0), change: '3 Low Stock', color: 'text-amber-500' },
              { label: 'Market Position', value: 'Elite', change: 'Top 1%', color: 'text-indigo-600' }
            ].map((metric, i) => (
              <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-gray-50 shadow-sm hover:shadow-2xl transition-all duration-500">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">{metric.label}</p>
                <p className={`text-4xl font-light ${metric.color} tracking-tight mb-2`}>{metric.value}</p>
                <div className="w-8 h-0.5 bg-gray-50 mb-3"></div>
                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{metric.change}</p>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-[3rem] border border-gray-50 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-900 mb-10 text-center">Revenue Trajectory</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#f8fafc" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                    <Tooltip contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(99, 102, 241, 0.12)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em'}} />
                    <Line type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={5} dot={{r: 8, fill: '#6366f1', strokeWidth: 3, stroke: '#fff'}} activeDot={{r: 10, shadow: '0 0 20px rgba(99, 102, 241, 0.4)'}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="bg-white p-10 rounded-[3rem] border border-gray-50 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-900 mb-10 text-center">Department Volume</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={CATEGORIES.filter(c => c !== 'All').map(c => ({ name: c, value: products.filter(p => p.category === c).length }))}>
                    <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#f8fafc" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 9, fontWeight: 700}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 9, fontWeight: 700}} />
                    <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(99, 102, 241, 0.1)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em'}} />
                    <Bar dataKey="value" fill="#6366f1" radius={[12, 12, 12, 12]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-[3rem] border border-gray-50 shadow-2xl shadow-indigo-100/10 overflow-hidden">
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 text-gray-400 text-[9px] font-bold uppercase tracking-[0.2em]">
                  <th className="px-10 py-8">Atelier Item</th>
                  <th className="px-10 py-8">Manifest</th>
                  <th className="px-10 py-8">Valuation</th>
                  <th className="px-10 py-8 text-center">Units</th>
                  <th className="px-10 py-8">Status</th>
                  <th className="px-10 py-8 text-right">Edit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {products.map(product => (
                  <tr key={product.id} className="hover:bg-gray-50/50 transition-all duration-300">
                    <td className="px-10 py-6">
                      <div className="flex items-center">
                        <div className="w-14 h-14 rounded-2xl overflow-hidden border border-gray-100 p-1 mr-6 flex-shrink-0">
                          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover rounded-xl" />
                        </div>
                        <span className="font-light text-gray-900 text-base tracking-tight">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-10 py-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">{product.category}</td>
                    <td className="px-10 py-6 text-gray-900 font-light text-lg tracking-tight">${product.price.toLocaleString()}</td>
                    <td className="px-10 py-6 text-center">
                      <div className="flex items-center justify-center space-x-4">
                        <button 
                          onClick={() => handleUpdateStock(product.id, product.stock - 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-50 hover:bg-white hover:shadow-lg transition-all text-xs border border-gray-200"
                        >
                          -
                        </button>
                        <span className={`text-sm font-bold ${product.stock < 5 ? 'text-rose-500' : 'text-gray-900'}`}>{product.stock}</span>
                        <button 
                          onClick={() => handleUpdateStock(product.id, product.stock + 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-50 hover:bg-white hover:shadow-lg transition-all text-xs border border-gray-200"
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <span className={`px-4 py-1.5 rounded-full text-[8px] font-bold tracking-widest ${product.stock > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                        {product.stock > 0 ? 'ACTIVE' : 'DEPLETED'}
                      </span>
                    </td>
                    <td className="px-10 py-6 text-right">
                      <button className="text-indigo-600 font-bold text-[10px] uppercase tracking-widest hover:underline">Revise</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
