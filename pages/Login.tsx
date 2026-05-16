
import React, { useState } from 'react';
import { User, Role } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth
    const user: User = {
      id: `u_${Math.random().toString(36).substr(2, 9)}`,
      name: email.split('@')[0],
      email: email,
      role: email.includes('admin') ? Role.ADMIN : Role.USER,
    };
    onLogin(user);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20 animate-fade-in">
      <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl shadow-indigo-100/50 border border-gray-50 text-center">
        <div className="mb-10">
          <div className="w-24 h-24 bg-white border border-gray-100 rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-2xl shadow-indigo-100 rotate-3 hover:rotate-0 transition-all duration-500 overflow-hidden p-1">
            <img src="https://i.pinimg.com/736x/86/6a/ea/866aea27dee7cb02470771f4697f5390.jpg" alt="Vintage Styles Logo" className="w-full h-full object-cover rounded-2xl" />
          </div>
          <h2 className="text-3xl font-light text-gray-900 tracking-tighter">{isRegistering ? 'Join the Salon' : 'Welcome Back'}</h2>
          <p className="text-gray-400 mt-3 text-sm font-light">Enter the world of <span className="text-indigo-600 font-medium">Vintage Styles</span> curated lifestyle</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 text-left">
          <div className="space-y-5">
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] block mb-3 ml-2">Email Address</label>
              <input 
                type="email" 
                required 
                className="w-full px-7 py-4 bg-gray-50 border-none rounded-2xl focus:ring-1 focus:ring-indigo-600/30 transition-all outline-none text-sm placeholder:text-gray-300"
                placeholder="curator@lumina.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] block mb-3 ml-2">Password</label>
              <input 
                type="password" 
                required 
                className="w-full px-7 py-4 bg-gray-50 border-none rounded-2xl focus:ring-1 focus:ring-indigo-600/30 transition-all outline-none text-sm placeholder:text-gray-300"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full py-5 bg-gray-900 text-white text-[11px] font-bold uppercase tracking-[0.4em] rounded-full hover:bg-indigo-600 shadow-xl shadow-indigo-50 transition-all transform active:scale-95 mt-4"
          >
            {isRegistering ? 'Register Now' : 'Sign In'}
          </button>
        </form>

        <div className="mt-12 pt-10 border-t border-gray-50">
          <p className="text-gray-400 text-sm font-light">
            {isRegistering ? 'Member already?' : "Not a member yet?"}
            <button 
              onClick={() => setIsRegistering(!isRegistering)}
              className="ml-2 text-indigo-600 font-bold hover:underline"
            >
              {isRegistering ? 'Sign In' : 'Join Us'}
            </button>
          </p>
          <div className="mt-6 p-5 bg-indigo-50/50 rounded-2xl text-[10px] text-indigo-600 leading-loose border border-indigo-100 font-medium font-bold">
            CURATOR ACCESS: Use an email containing "admin" for professional atelier management tools.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
