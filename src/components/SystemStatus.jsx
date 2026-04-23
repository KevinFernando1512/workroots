import React from 'react';
import { useApp } from '../data/store';
import { X, Bell, Zap, ShieldAlert, Trophy, Sparkles } from 'lucide-react';

export default function SystemStatus() {
  const { data, clearNotification } = useApp();
  const { notification } = data;

  if (!notification) return null;

  const getIcon = () => {
    switch (notification.type) {
      case 'LEVEL_UP': return <Trophy className="text-cyan animate-bounce" size={24} />;
      case 'ALERT': return <ShieldAlert className="text-magenta animate-pulse" size={24} />;
      default: return <Bell className="text-cyan" size={24} />;
    }
  };

  const getHeader = () => {
    switch (notification.type) {
      case 'LEVEL_UP': return '[ LEVEL UP ]';
      case 'ALERT': return '[ SYSTEM ALERT ]';
      default: return '[ SYSTEM STATUS ]';
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-midnight/80 backdrop-blur-md animate-fade-in">
      <div className="liquid-glass hologram-card w-full max-w-sm p-8 relative overflow-hidden border-cyan/40">
        {/* Scan line effect */}
        <div className="absolute inset-x-0 top-0 h-px bg-cyan/40 shadow-[0_0_15px_rgba(0,229,255,1)] animate-scan"></div>
        
        <div className="status-header text-cyan tracking-[0.6em]">
           {getHeader()}
        </div>

        <div className="flex flex-col items-center text-center mt-6">
           <div className="w-16 h-16 rounded-2xl bg-cyan/10 border border-cyan/30 flex items-center justify-center mb-6">
              {getIcon()}
           </div>
           
           <h2 className="text-xl font-black mb-3 text-white tracking-widest uppercase" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              {notification.title}
           </h2>
           
           <p className="text-sm text-white/60 leading-relaxed font-medium">
              {notification.message}
           </p>

           <button 
             onClick={clearNotification}
             className="btn-hologram btn-hologram-active w-full mt-8 py-4 group"
           >
              <span className="text-xs font-black tracking-[0.3em] uppercase">Confirm Protocol</span>
              <Sparkles size={14} className="group-hover:rotate-12 transition-transform" />
           </button>
        </div>

        {/* HUD Corners */}
        <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-cyan/40"></div>
        <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-cyan/40"></div>
        <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-cyan/40"></div>
        <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-cyan/40"></div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          0% { top: 0; }
          100% { top: 100%; }
        }
        .animate-scan {
          animation: scan 3s linear infinite;
        }
      `}} />
    </div>
  );
}
