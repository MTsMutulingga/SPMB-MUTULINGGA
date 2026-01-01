
import React, { useState } from 'react';
import { User, AppView } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
  view: 'LOGIN';
  setView: (view: AppView) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin, view, setView }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showForgotInfo, setShowForgotInfo] = useState(false);

  const VALID_USERNAME = 'Mutulingga';
  const VALID_PASSWORD = 'Jaya';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      const user: User = { 
        id: 'operator-jaya', 
        username: VALID_USERNAME, 
        email: 'mutulinggajaya@gmail.com', 
        role: 'STAFF' 
      };
      onLogin(user);
    } else {
      setError('Username atau Password salah.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl w-full max-w-md border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-[#800000]"></div>
        <div className="absolute top-0 right-0 w-1/2 h-2 bg-yellow-400"></div>
        
        <div className="text-center mb-8">
          <div className="inline-block bg-[#800000] p-4 rounded-3xl mb-4 shadow-lg shadow-red-100 relative">
            <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L14.4 7.6L20 8.4L16 12.5L17.2 18.2L12 15.5L6.8 18.2L8 12.5L4 8.4L9.6 7.6L12 2Z" />
            </svg>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full border-2 border-white"></div>
          </div>
          <h2 className="text-2xl font-black text-[#800000] leading-tight">SPMB MTs Muhammadiyah 01 Purbalingga</h2>
          <p className="text-slate-500 text-xs mt-2 font-medium italic">Sistem Informasi Pendaftaran Terpadu</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-700 text-red-700 text-xs font-bold rounded-r-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">Username</label>
            <input
              type="text"
              className="w-full p-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-red-500/10 focus:border-[#800000] focus:outline-none transition-all font-semibold"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Mutulingga"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">Password</label>
            <input
              type="password"
              className="w-full p-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-red-500/10 focus:border-[#800000] focus:outline-none transition-all font-semibold"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          
          <button
            type="submit"
            className="w-full py-4 bg-[#800000] text-white rounded-2xl font-black text-lg hover:bg-red-900 transition transform active:scale-95 shadow-xl shadow-red-100"
          >
            Masuk Sistem
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <button onClick={() => setShowForgotInfo(!showForgotInfo)} className="text-sm font-bold text-blue-700 hover:text-[#800000] transition">Bantuan Akses?</button>
          {showForgotInfo && (
            <div className="mt-4 p-4 bg-red-50 rounded-2xl text-[10px] text-[#800000] leading-relaxed text-left border border-red-100">
              <p className="font-bold mb-1">Hubungi Administrator:</p>
              <a href="mailto:mutulinggajaya@gmail.com" className="font-black underline text-blue-700">mutulinggajaya@gmail.com</a>
            </div>
          )}
        </div>
        
        <div className="mt-8 text-center flex items-center justify-center gap-2">
           <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
           <p className="text-[9px] text-slate-300 font-bold uppercase tracking-widest">© 2024 MTs Muhammadiyah 01 Purbalingga</p>
           <div className="w-2 h-2 bg-blue-700 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};
