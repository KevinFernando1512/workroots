import React, { useState } from 'react';
import { useApp } from '../data/store';
import { User, Edit3, Scale, Sparkles, Activity, Droplets, LogOut } from 'lucide-react';
import Modal from '../components/Modal';

const statConfig = [
  { key: 'str', label: 'STRENGTH', icon: '💪', color: 'var(--color-magenta)' },
  { key: 'vit', label: 'VITALITY', icon: '🛡️', color: 'var(--color-emerald)' },
  { key: 'agi', label: 'AGILITY', icon: '⚡', color: 'var(--color-cyan)' },
  { key: 'int', label: 'INTELLIGENCE', icon: '🧠', color: 'var(--color-gold)' },
  { key: 'per', label: 'PERCEPTION', icon: '👁️', color: 'var(--color-cyan)' },
];

export default function Profile() {
  const { data, updateProfile, totalCalories, logout } = useApp();
  const { profile } = data;
  const [showEdit, setShowEdit] = useState(false);
  const [form, setForm] = useState({ ...profile });

  const xpPercent = Math.round((profile.xp / profile.xpToNext) * 100);
  const waterPercent = Math.min(100, (data.waterIntake / data.waterGoal) * 100);
  const caloriesPercent = Math.min(100, (totalCalories / profile.dailyCalorieGoal) * 100);

  const handleSave = () => {
    updateProfile(form);
    setShowEdit(false);
  };

  const handleCancel = () => {
    setForm({ ...profile });
    setShowEdit(false);
  };

  return (
    <div className="page-container relative no-scrollbar">
      {/* STATUS Header */}
      <div className="status-header text-cyan tracking-[1em] mb-8">
         STATUS
      </div>

      {/* Main Character Identity */}
      <div className="flex flex-col items-center mb-10 animate-slide-up">
         <div className="relative mb-8">
            <div className="w-28 h-36 liquid-glass border-cyan/30 shadow-[0_0_40px_rgba(0,229,255,0.08)] flex items-center justify-center overflow-hidden relative group">
               {profile.avatar ? (
                 <img src={profile.avatar} alt="Identity" className="w-full h-full object-cover" />
               ) : (
                 <div className="flex flex-col items-center opacity-20 group-hover:opacity-40 transition-opacity">
                    <User size={56} />
                    <p className="text-[7px] font-black mt-1 uppercase tracking-wider">No Data</p>
                 </div>
               )}
               {/* Identity Scan Line */}
               <div className="absolute inset-x-0 h-px bg-cyan/30 shadow-[0_0_10px_cyan] animate-scan-slow top-0"></div>
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-[#05070a] border border-cyan/30 rounded-full z-10 shadow-[0_0_20px_rgba(0,0,0,1)] flex items-center gap-2">
               <span className="text-xl font-black glow-text-cyan" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  {profile.level}
               </span>
               <span className="text-[7px] font-black text-cyan/40 uppercase tracking-widest">Level</span>
            </div>
         </div>

         <div className="text-center">
            <h2 className="text-xl font-bold tracking-widest uppercase text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
               {profile.name}
            </h2>
            <p className="text-[10px] font-black text-cyan/50 uppercase tracking-[0.2em] mt-1">{profile.title}</p>
         </div>
      </div>

      {/* XP Progress Bar */}
      <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.05s' }}>
        <div className="flex justify-between text-[9px] font-black uppercase tracking-widest mb-2 px-1">
          <span className="text-white/40">Experience</span>
          <span className="text-cyan">{profile.xp} / {profile.xpToNext} XP</span>
        </div>
        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/8 relative">
          <div className="h-full bg-gradient-to-r from-cyan/40 to-cyan shadow-[0_0_15px_rgba(0,229,255,0.6)] transition-all duration-1000" style={{ width: `${xpPercent}%` }}></div>
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_4px,rgba(0,0,0,0.2)_4px,rgba(0,0,0,0.2)_8px)] pointer-events-none"></div>
        </div>
      </div>

      {/* Resource Bars (HP/MP style) */}
      <div className="space-y-5 mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
         <div>
            <div className="flex justify-between text-[9px] font-black uppercase tracking-widest mb-2 px-1">
               <div className="flex items-center gap-2">
                  <Activity size={12} className="text-emerald" />
                  <span>Energy (KCAL)</span>
               </div>
               <span>{totalCalories} / {profile.dailyCalorieGoal}</span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/8 relative">
               <div className="h-full bg-gradient-to-r from-emerald/40 to-emerald shadow-[0_0_15px_rgba(0,255,136,0.6)] transition-all duration-1000" style={{ width: `${caloriesPercent}%` }}></div>
               <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_4px,rgba(0,0,0,0.2)_4px,rgba(0,0,0,0.2)_8px)] pointer-events-none"></div>
            </div>
         </div>

         <div>
            <div className="flex justify-between text-[9px] font-black uppercase tracking-widest mb-2 px-1">
               <div className="flex items-center gap-2">
                  <Droplets size={12} className="text-cyan" />
                  <span>Mana (Water)</span>
               </div>
               <span>{data.waterIntake} / {data.waterGoal}</span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/8 relative">
               <div className="h-full bg-gradient-to-r from-cyan/40 to-cyan shadow-[0_0_15px_rgba(0,229,255,0.6)] transition-all duration-1000" style={{ width: `${waterPercent}%` }}></div>
               <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_4px,rgba(0,0,0,0.2)_4px,rgba(0,0,0,0.2)_8px)] pointer-events-none"></div>
            </div>
         </div>
      </div>

      {/* Attributes HUD Grid */}
      <div className="space-y-3 mb-10 animate-slide-up" style={{ animationDelay: '0.15s' }}>
         {statConfig.map((stat) => (
           <div key={stat.key} className="liquid-glass p-4 border-white/5 flex items-center justify-between group hover:border-cyan/20 transition-all">
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                    {stat.icon}
                 </div>
                 <span className="text-[9px] font-black tracking-[0.2em] text-white/50 uppercase">{stat.label}</span>
              </div>
              <div className="flex items-center gap-3 pr-4">
                 <span className="text-lg font-black text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                    {profile.stats[stat.key]}
                 </span>
                 <span className="text-[9px] font-black text-emerald">(+0)</span>
              </div>
           </div>
         ))}
      </div>

      {/* Edit Button */}
      <button 
        onClick={() => { setForm({ ...profile }); setShowEdit(true); }}
        className="btn-hologram w-full py-4 text-white/40 hover:text-cyan hover:border-cyan/40 transition-all group mb-6"
      >
         <Edit3 size={16} />
         <span className="text-[9px] font-black tracking-widest uppercase">Identity Configuration</span>
      </button>

      {/* Logout Button */}
      <button 
        onClick={() => logout()} 
        className="w-full py-4 text-[9px] font-black text-magenta/40 hover:text-magenta uppercase tracking-widest transition-all flex items-center justify-center gap-2"
      >
         <LogOut size={14} />
         Disconnect Identity (Logout)
      </button>

      {/* Edit Modal with Cancel/Confirm */}
      <Modal 
        isOpen={showEdit} 
        onClose={handleCancel} 
        title="Configuration"
        showActions
        confirmLabel="Save"
        cancelLabel="Cancel"
        onConfirm={handleSave}
        onCancel={handleCancel}
      >
         <div className="space-y-5">
            <div>
               <label className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-2 block">Name</label>
               <input 
                 value={form.name} 
                 onChange={e => setForm({...form, name: e.target.value})}
                 className="input-noir"
               />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                 <label className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-2 block">Mass (KG)</label>
                 <input 
                   type="number"
                   value={form.weight} 
                   onChange={e => setForm({...form, weight: parseInt(e.target.value)})}
                   className="input-noir"
                 />
              </div>
              <div>
                 <label className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-2 block">Energy Cap (KCAL)</label>
                 <input 
                   type="number"
                   value={form.dailyCalorieGoal} 
                   onChange={e => setForm({...form, dailyCalorieGoal: parseInt(e.target.value)})}
                   className="input-noir"
                 />
              </div>
            </div>
            <div>
              <label className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-2 block">Height (CM)</label>
              <input 
                type="number"
                value={form.height || 175} 
                onChange={e => setForm({...form, height: parseInt(e.target.value)})}
                className="input-noir"
              />
            </div>
         </div>
      </Modal>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scanSlow {
          0% { top: -10%; }
          100% { top: 110%; }
        }
        .animate-scan-slow {
          animation: scanSlow 5s linear infinite;
        }
      `}} />
    </div>
  );
}
