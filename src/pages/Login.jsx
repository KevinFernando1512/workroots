import React, { useState } from 'react';
import { useApp } from '../data/store';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Mail, Lock, AlertTriangle } from 'lucide-react';

export default function Login() {
  const { login, sessionExpired } = useApp();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = login(form.email, form.password);
    if (res.success) navigate('/');
    else setError(res.message);
  };

  return (
    <div className="page-container flex flex-col justify-center min-h-[90vh] no-scrollbar">
      <div className="liquid-glass hologram-card p-8 sm:p-10 animate-slide-up relative overflow-hidden group">
        <div className="status-header text-cyan tracking-[0.5em] mb-8">
           [ SYSTEM IDENTIFICATION ]
        </div>

        {/* 30-day session expired warning */}
        {sessionExpired && (
          <div className="mb-6 p-4 rounded-xl bg-orange/10 border border-orange/30 flex items-center gap-3 animate-fade-in">
            <AlertTriangle size={18} className="text-orange shrink-0" />
            <p className="text-[9px] font-black text-orange uppercase tracking-widest">
              Session expired (30 days). Please log in again and update your details.
            </p>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-magenta/10 border border-magenta/30 text-[9px] font-black text-magenta uppercase tracking-widest text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          <div>
            <label className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-2 block">Hunter Designator (Email)</label>
            <div className="relative">
              <input
                type="email"
                required
                className="input-noir pl-11"
                placeholder="shadow@sovereign.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30 text-cyan" size={16} />
            </div>
          </div>

          <div>
            <label className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-2 block">Secure Key (Password)</label>
            <div className="relative">
              <input
                type="password"
                required
                className="input-noir pl-11"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30 text-cyan" size={16} />
            </div>
          </div>

          <button type="submit" className="cyber-pill cyber-pill-active w-full py-5 shadow-[0_0_35px_rgba(0,229,255,0.4)]">
            <LogIn size={18} />
            <span className="text-xs">Initiate Identity Scan</span>
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 relative z-10">
          <button 
            className="w-full py-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-all flex items-center justify-center gap-3 group grayscale hover:grayscale-0"
          >
            <img src="https://www.google.com/favicon.ico" alt="google" className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity" />
            <span className="text-[8px] font-black uppercase tracking-widest text-white/40 group-hover:text-white">Google Integration</span>
          </button>
        </div>

        <div className="mt-6 text-center">
          <Link to="/register" className="text-[9px] font-black uppercase tracking-widest text-white/30 hover:text-cyan transition-colors">
            New Prospect? <span className="text-cyan">Register Identity</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
