import React, { useState } from 'react';
import { useApp } from '../data/store';
import ProgressRing from '../components/ProgressRing';
import Modal from '../components/Modal';
import { Plus, Check, Flame, Edit2, Trash2, Shield, Brain, Heart, Zap, Sparkles, Activity } from 'lucide-react';

export default function HabitTracker() {
  const { data } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [form, setForm] = useState({ name: '', icon: '💧', color: '#00e5ff' });

  const icons = ['💧', '📖', '🧘', '🌙', '🏃', '📝', '🎯', '💊', '🌅', '🧠', '🛡️', '⚡', '🔋'];
  const colors = ['#00e5ff', '#00ff88', '#ff3366', '#ff6b35', '#ffd700', '#6C4CF1'];
  
  // Dummy data for habits if not present in store yet or for consistent UI testing
  const habits = data.habits || [];
  const habitsCompleted = habits.filter(h => h.completed).length;
  const completionPercent = habits.length > 0 ? Math.round((habitsCompleted / habits.length) * 100) : 0;

  const handleOpenAdd = () => {
    setEditingHabit(null);
    setForm({ name: '', icon: '💧', color: '#00e5ff' });
    setShowModal(true);
  };

  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const todayIdx = (new Date().getDay() + 6) % 7;

  return (
    <div className="page-container relative no-scrollbar">
      <div className="status-header text-cyan tracking-[0.8em] mb-10">
         [ QUEST PROTOCOLS ]
      </div>

      {/* Sync HUD Card */}
      <div className="liquid-glass hologram-card p-8 mb-10 animate-slide-up">
        <div className="flex items-center gap-10">
           <div className="relative">
              <ProgressRing radius={54} stroke={6} progress={completionPercent} color="var(--color-cyan)">
                 <div className="text-center font-black">
                    <p className="text-xl text-white">{completionPercent}%</p>
                    <p className="text-[7px] text-cyan opacity-60 uppercase">Sync</p>
                 </div>
              </ProgressRing>
           </div>
           <div className="flex-1">
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/40 mb-2">Protocol Status</p>
              <h3 className="text-2xl font-black uppercase tracking-tight">{habitsCompleted} / {habits.length}</h3>
              <div className="flex gap-2 mt-4">
                 {days.map((day, i) => (
                   <div 
                     key={i}
                     className={`w-7 h-7 rounded-lg flex items-center justify-center text-[9px] font-black border transition-all ${
                       i === todayIdx ? 'bg-cyan text-midnight border-cyan shadow-[0_0_15px_rgba(0,229,255,0.4)]' :
                       i < todayIdx ? 'bg-white/5 text-white/40 border-white/10' : 'bg-transparent text-white/10 border-white/5'
                     }`}
                   >
                     {day}
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>

      {/* Habits List */}
      <div className="space-y-4 mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-cyan px-2 mb-4">Daily Requirements</h2>
        
        {habits.length === 0 ? (
           <div className="liquid-glass p-12 text-center text-white/20 border-dashed border-white/10 uppercase font-black text-[10px] tracking-widest">
              No active habit protocols
           </div>
        ) : (
          habits.map((habit) => (
            <div 
              key={habit.id}
              className={`liquid-glass hologram-card p-5 flex items-center gap-5 cursor-pointer relative group transition-all ${
                habit.completed ? 'opacity-40 grayscale saturate-0' : 'hover:border-cyan/40'
              }`}
            >
              <div className={`w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform ${habit.completed ? '' : 'text-cyan'}`}>
                 {habit.completed ? <Check size={28} /> : habit.icon}
              </div>

              <div className="flex-1 min-w-0">
                 <h3 className={`text-base font-black uppercase tracking-tight ${habit.completed ? 'line-through text-white/50' : 'text-white'}`}>
                   {habit.name}
                 </h3>
                 <div className="flex items-center gap-2 mt-1.5">
                    <Flame size={12} className="text-cyan opacity-60" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-white/30">
                      {habit.streak || 0} DAY CYCLE
                    </span>
                 </div>
              </div>

              <div className="h-6 w-px bg-white/5"></div>
              
              <div className="text-right">
                 <div className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-all ${
                    habit.completed ? 'bg-emerald text-midnight border-emerald' : 'bg-white/5 border-white/10 text-white/20'
                 }`}>
                    <Zap size={16} />
                 </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* FAB */}
      <button 
        onClick={handleOpenAdd} 
        className="fixed bottom-24 right-6 w-16 h-16 rounded-full bg-cyan text-midnight flex items-center justify-center shadow-[0_10px_30px_rgba(0,229,255,0.4)] hover:scale-110 active:scale-95 transition-all z-30"
      >
        <Plus size={32} />
      </button>

      {/* Modal Re-styled */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Identity Protocol" fullWidth>
        <div className="space-y-6 py-2 pb-10">
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-3 block">Protocol Identifier</label>
            <input
              type="text"
              placeholder="Ex. Morning Meditation"
              className="input-noir"
            />
          </div>

          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-3 block">Protocol Matrix Icon</label>
            <div className="grid grid-cols-6 gap-3">
              {icons.map(icon => (
                <button
                  key={icon}
                  className={`w-12 h-12 rounded-xl text-lg flex items-center justify-center transition-all bg-white/5 border border-white/10 hover:border-cyan/40`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          <button className="cyber-pill cyber-pill-active w-full py-5 mt-4">
             <Sparkles size={18} />
             <span className="text-xs">Initialize Requirement</span>
          </button>
        </div>
      </Modal>
    </div>
  );
}
