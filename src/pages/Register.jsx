import React, { useState } from 'react';
import { useApp } from '../data/store';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, Scale, Target, Sparkles, ChevronRight, ChevronLeft } from 'lucide-react';

export default function Register() {
  const { register } = useApp();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', email: '', password: '', weight: 70, goal: 'Maintenance' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 2) {
        setStep(2);
        return;
    }
    const res = register(form.email, form.password, form.name, { weight: form.weight, goal: form.goal });
    if (res.success) navigate('/');
    else setError(res.message);
  };

  return (
    <div className="page-container flex flex-col justify-center min-h-[90vh] no-scrollbar">
      <div className="liquid-glass hologram-card p-10 animate-slide-up relative overflow-hidden group">
        <div className="status-header text-cyan tracking-[0.6em] mb-8">
           [ IDENTITY REGISTRATION ]
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-magenta/10 border border-magenta/30 text-[10px] font-black text-magenta uppercase tracking-widest text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          {step === 1 ? (
            <div className="space-y-6 animate-fade-in">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">Hunter Designator</label>
                <input
                  type="text"
                  required
                  className="input-noir"
                  placeholder="Sung Jin-Woo"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">Identity Code (Email)</label>
                <input
                  type="email"
                  required
                  className="input-noir"
                  placeholder="shadow@sovereign.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">Security Overlay (Password)</label>
                <input
                  type="password"
                  required
                  className="input-noir"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </div>

              <button type="submit" className="cyber-pill cyber-pill-active w-full py-5 mt-4 group">
                <span className="text-xs">Next Phase Intelligence</span>
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ) : (
            <div className="space-y-6 animate-fade-in">
               <button onClick={() => setStep(1)} className="flex items-center gap-2 text-[10px] font-black text-white/30 uppercase tracking-widest hover:text-white transition-colors">
                  <ChevronLeft size={14} /> Back to Identity
               </button>

               <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">Physical Mass (KG)</label>
                <div className="relative">
                  <input
                    type="number"
                    required
                    className="input-noir pl-12"
                    value={form.weight}
                    onChange={(e) => setForm({ ...form, weight: parseInt(e.target.value) })}
                  />
                  <Scale className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30 text-cyan" size={18} />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-3 block">Evolution Objective</label>
                <div className="grid grid-cols-1 gap-2">
                  {['Fat Loss', 'Muscle Gain', 'Maintenance'].map(g => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setForm({ ...form, goal: g })}
                      className={`py-4 rounded-xl text-[10px] font-black uppercase transition-all flex items-center justify-center gap-2 ${
                        form.goal === g 
                          ? 'bg-cyan text-midnight shadow-[0_0_20px_rgba(0,229,255,0.4)]' 
                          : 'bg-white/5 border border-white/10 text-white/40'
                      }`}
                    >
                      <Target size={14} />
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" className="cyber-pill cyber-pill-active w-full py-5 mt-4">
                <Sparkles size={18} />
                <span className="text-xs">Establish Awakening</span>
              </button>
            </div>
          )}
        </form>

        <div className="mt-8 text-center">
          <Link to="/login" className="text-[10px] font-black uppercase tracking-widest text-white/30 hover:text-cyan transition-colors">
            Already awakening? <span className="text-cyan">Login</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
