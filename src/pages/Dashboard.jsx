import React from 'react';
import { useApp } from '../data/store';
import { Flame, Droplets, Dumbbell, Zap, Scan, Activity, Swords, Wind, Apple, Bell, Plus } from 'lucide-react';
import ProgressRing from '../components/ProgressRing';

export default function Dashboard() {
  const { data, totalCalories, logout } = useApp();
  const { profile, streak, waterIntake, waterGoal } = data;

  const caloriePercent = Math.round((totalCalories / (profile.dailyCalorieGoal || 2500)) * 100);
  const xpPercent = Math.round(((profile.xp || 0) / (profile.xpToNext || 500)) * 100);

  return (
    <div className="page-container relative bg-midnight text-white min-h-screen no-scrollbar">
      {/* Top Bar HUD */}
      <div className="flex items-center justify-between mb-10 px-2 pt-4 animate-fade-in">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-cyan/30 flex items-center justify-center bg-cyan/10">
             <UserPortrait avatar={profile.avatar} name={profile.name} />
          </div>
          <div>
            <p className="text-[8px] font-black uppercase tracking-[0.3em] text-cyan opacity-60">Identity Verified</p>
            <h1 className="text-sm font-bold tracking-tight uppercase" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Hi {profile.name} 👋
            </h1>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
           <button className="relative group">
              <div className="absolute inset-0 bg-cyan blur-md opacity-0 group-hover:opacity-20 transition-opacity"></div>
              <Bell size={20} className="text-white/60 group-hover:text-cyan transition-colors" />
           </button>
           <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan shadow-[0_0_8px_rgba(0,229,255,0.8)]"></div>
           </div>
        </div>
      </div>

      {/* Main Feature Node (Liquid Glass) */}
      <div className="liquid-glass p-8 mb-10 animate-slide-up relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:scale-175 duration-700">
           <Zap size={100} className="text-cyan" />
        </div>
        
        <div className="relative z-10">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-cyan mb-2">Cycle Status: Day {streak || 1}</p>
          <h2 className="text-3xl font-black mb-6 tracking-tight leading-tight">
            Your Program is <br/>
            <span className="glow-text-cyan text-cyan">IN PROGRESS</span>
          </h2>

          <div className="flex items-center gap-8 py-4 border-t border-white/5">
             <div className="text-center">
                <p className="text-[8px] font-black text-white/30 uppercase mb-1">Time Active</p>
                <p className="text-xl font-bold">4h<span className="text-[10px] text-cyan ml-0.5">▲</span></p>
             </div>
             <div className="w-px h-8 bg-white/10"></div>
             <div className="text-center">
                <p className="text-[8px] font-black text-white/30 uppercase mb-1">Intensity Index</p>
                <p className="text-xl font-bold">113<span className="text-[10px] text-emerald ml-0.5">●</span></p>
             </div>
          </div>
        </div>
      </div>

      {/* Floating Resource Nodes */}
      <div className="grid grid-cols-2 gap-6 mb-10">
        {/* Core Organ Node (Heart/Calorie) */}
        <div className="liquid-glass hologram-card p-6 flex flex-col items-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
           <div className="relative group mb-4">
              <div className="absolute inset-0 bg-red-500 blur-2xl opacity-5 animate-pulse"></div>
              <Activity size={48} className="text-white/20 group-hover:text-cyan transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <Swords size={20} className="text-cyan opacity-80" />
              </div>
           </div>
           <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">Burn Phase</p>
           <h3 className="text-xl font-black">{totalCalories} <span className="text-[10px] text-cyan/60 uppercase">kcal</span></h3>
           <div className="w-full h-1 bg-white/5 rounded-full mt-3 overflow-hidden">
              <div className="h-full bg-cyan shadow-[0_0_10px_rgba(0,229,255,1)]" style={{ width: `${Math.min(100, caloriePercent)}%` }}></div>
           </div>
        </div>

        {/* Liquid Status Node (Water) */}
        <div className="liquid-glass hologram-card p-6 flex flex-col items-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
           <div className="relative mb-4 group">
              <div className="absolute inset-0 bg-cyan blur-2xl opacity-5"></div>
              <Droplets size={48} className="text-white/20 group-hover:text-cyan transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-8 h-8 rounded-full border border-cyan/20 animate-spin-slow"></div>
              </div>
           </div>
           <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">Fluid Level</p>
           <h3 className="text-xl font-black">{waterIntake} <span className="text-[10px] text-cyan/60 uppercase">/ {waterGoal}</span></h3>
           <div className="w-full h-1 bg-white/5 rounded-full mt-3 overflow-hidden">
              <div className="h-full bg-cyan shadow-[0_0_10px_rgba(0,229,255,1)]" style={{ width: `${(waterIntake / waterGoal) * 100}%` }}></div>
           </div>
        </div>
      </div>

      {/* Dynamic Status Display (Hologram Video Feel) */}
      <div className="liquid-glass p-0 mb-10 overflow-hidden animate-slide-up relative h-48 group" style={{ animationDelay: '0.3s' }}>
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop')] bg-cover bg-center brightness-50 grayscale group-hover:grayscale-0 group-hover:brightness-75 transition-all duration-700"></div>
         <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-transparent"></div>
         
         <div className="absolute bottom-0 left-0 right-0 p-6 z-10 flex items-center justify-between">
            <div>
               <p className="text-[9px] font-black uppercase tracking-[0.3em] text-cyan mb-1">System Quest</p>
               <h4 className="text-lg font-black tracking-tight uppercase">Initiate Tactical Training</h4>
               <p className="text-[10px] text-white/40 uppercase">33 min protocol</p>
            </div>
            <button className="w-12 h-12 rounded-full bg-white text-midnight flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:scale-110 transition-transform">
               <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-midnight border-b-[6px] border-b-transparent ml-1"></div>
            </button>
         </div>
         <div className="absolute top-4 right-4 px-2 py-1 bg-midnight/60 backdrop-blur-md rounded-lg border border-white/10 text-[8px] font-black uppercase tracking-widest">
            33 sec
         </div>
      </div>

      {/* Floating Center FAB */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
         <div className="relative group">
            <div className="absolute inset-0 bg-cyan blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <button className="w-16 h-16 rounded-full bg-cyan text-midnight flex items-center justify-center shadow-[0_10px_30px_rgba(0,229,255,0.5)] active:scale-90 transition-all border-4 border-midnight relative z-10">
               <Plus size={32} strokeWidth={3} />
            </button>
         </div>
      </div>
      
      {/* Bottom Padding for Nav */}
      <div className="h-10"></div>
    </div>
  );
}

function UserPortrait({ avatar, name }) {
    if (avatar) return <img src={avatar} alt={name} className="w-full h-full object-cover rounded-full" />;
    return <Scan size={20} className="text-cyan" />;
}
