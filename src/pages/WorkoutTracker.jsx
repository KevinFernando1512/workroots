import React, { useState } from 'react';
import { useApp } from '../data/store';
import { Plus, Check, Trophy, Timer, Activity, Dumbbell, Zap, Swords, Shield, MoreVertical } from 'lucide-react';
import Modal from '../components/Modal';

export default function WorkoutTracker() {
  const { data, toggleWorkout } = useApp();
  const [showModal, setShowModal] = useState(false);

  const activeQuests = data.workouts.filter(w => !w.done);
  const completedQuests = data.workouts.filter(w => w.done);

  return (
    <div className="page-container relative no-scrollbar">
      <div className="status-header text-cyan tracking-[0.8em] mb-10">
         [ TRAINING CHAMBER ]
      </div>

      {/* Header Level Indicator */}
      <div className="flex items-center justify-between mb-8 px-2 animate-fade-in">
        <div>
           <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-1">Active Readiness</p>
           <h1 className="text-xl font-bold uppercase" style={{ fontFamily: 'Orbitron, sans-serif' }}>Current Loadout</h1>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-cyan/10 border border-cyan/40 flex items-center justify-center relative overflow-hidden">
           <Zap size={20} className="text-cyan animate-pulse" />
           <div className="absolute inset-0 bg-cyan/5 animate-pulse-cyan"></div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 gap-4 mb-10 animate-slide-up">
        <div className="liquid-glass hologram-card p-4 flex flex-col items-center">
           <p className="text-[8px] font-black text-white/30 uppercase mb-2">Total Quests</p>
           <h3 className="text-2xl font-black">{data.workouts.length}</h3>
        </div>
        <div className="liquid-glass hologram-card p-4 flex flex-col items-center border-emerald/20">
           <p className="text-[8px] font-black text-white/30 uppercase mb-2">Completion</p>
           <h3 className="text-2xl font-black text-emerald">{completedQuests.length}</h3>
        </div>
      </div>

      {/* Active Exercises List */}
      <div className="space-y-4 mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-cyan px-2 mb-4">Active Missions</h2>
        
        {activeQuests.length === 0 ? (
          <div className="liquid-glass p-12 text-center text-white/20 border-dashed border-white/10 uppercase font-black text-[10px] tracking-widest">
             No active training protocols
          </div>
        ) : (
          activeQuests.map((workout) => (
            <WorkoutNode key={workout.id} workout={workout} onToggle={() => toggleWorkout(workout.id)} />
          ))
        )}
      </div>

      {/* Completed Missions */}
      {completedQuests.length > 0 && (
        <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 px-2 mb-4">Archives</h2>
          {completedQuests.map((workout) => (
            <WorkoutNode key={workout.id} workout={workout} onToggle={() => toggleWorkout(workout.id)} isDone />
          ))}
        </div>
      )}

      {/* FAB */}
      <button 
        onClick={() => setShowModal(true)} 
        className="fixed bottom-24 right-6 w-16 h-16 rounded-full bg-cyan text-midnight flex items-center justify-center shadow-[0_10px_30px_rgba(0,229,255,0.4)] hover:scale-110 active:scale-95 transition-all z-30"
      >
        <Plus size={32} />
      </button>

      {/* Modal Re-designed */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Mission Protocol" fullWidth>
         <div className="py-2 pb-10 space-y-6">
            <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] text-center mb-6">Enter tactical details to establish protocol</p>
            <div className="space-y-4">
               <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">Protocol Name</label>
                  <input className="input-noir" placeholder="Ex. Heavy Lifting" />
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">Series (Sets)</label>
                     <input className="input-noir" placeholder="5" type="number" />
                  </div>
                  <div>
                     <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">Units (Reps)</label>
                     <input className="input-noir" placeholder="12" type="number" />
                  </div>
               </div>
            </div>
            
            <button className="cyber-pill cyber-pill-active w-full py-5 mt-6">
               <Zap size={18} />
               <span className="text-xs">Initiate Protocol</span>
            </button>
         </div>
      </Modal>
    </div>
  );
}

function WorkoutNode({ workout, onToggle, isDone }) {
   return (
      <div 
        onClick={onToggle}
        className={`liquid-glass hologram-card p-5 flex items-center gap-5 cursor-pointer relative transition-all group ${
          isDone ? 'opacity-30 grayscale saturate-0' : 'hover:border-cyan/40'
        }`}
      >
        <div className={`w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center transition-all group-hover:scale-110 ${isDone ? '' : 'text-cyan'}`}>
           {isDone ? <Check size={24} /> : <Dumbbell size={24} />}
        </div>
        
        <div className="flex-1 min-w-0">
           <h3 className={`text-base font-black uppercase tracking-tight ${isDone ? 'line-through' : 'text-white'}`}>
              {workout.name}
           </h3>
           <div className="flex items-center gap-4 mt-1.5 opacity-60">
              <div className="flex items-center gap-1">
                 <Swords size={10} className="text-cyan" />
                 <span className="text-[9px] font-black tracking-widest uppercase">{workout.reps || 0} REPS</span>
              </div>
              <div className="flex items-center gap-1">
                 <Zap size={10} className="text-emerald" />
                 <span className="text-[9px] font-black tracking-widest uppercase">{workout.calories || 0} KCAL</span>
              </div>
           </div>
        </div>
        
        <div className="text-right">
           <div className="px-2 py-1 bg-cyan/10 border border-cyan/20 rounded text-[8px] font-black text-cyan uppercase tracking-widest">
              Lvl 1
           </div>
        </div>

        {/* Scan effect lines */}
        <div className="absolute top-0 right-0 w-8 h-8 opacity-[0.02]">
           <Scan size={32} />
        </div>
      </div>
   );
}
