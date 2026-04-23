import React from 'react';
import { X } from 'lucide-react';

export default function Modal({ isOpen, onClose, title, children, onConfirm, onCancel, confirmLabel, cancelLabel, showActions = false, confirmDisabled = false }) {
  if (!isOpen) return null;

  const handleCancel = () => {
    if (onCancel) onCancel();
    else onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-midnight/80 backdrop-blur-lg animate-fade-in" onClick={onClose}>
      <div 
        className="liquid-glass hologram-card w-full max-w-md mx-4 mb-8 sm:mb-0 p-8 animate-slide-up relative overflow-hidden max-h-[85vh] overflow-y-auto no-scrollbar" 
        onClick={e => e.stopPropagation()}
      >
        {/* HUD Decoration */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan/20"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan/20"></div>
        
        <div className="flex items-center justify-between mb-8 relative z-10">
          <h3 className="text-sm font-black text-cyan tracking-[0.3em] uppercase" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            [ {title} ]
          </h3>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-white/40 hover:text-white hover:border-cyan/40 hover:bg-cyan/10 transition-all shrink-0"
          >
            <X size={18} />
          </button>
        </div>
        
        <div className="relative z-10">
           {children}
        </div>

        {/* Cancel / Confirm Buttons */}
        {showActions && (
          <div className="relative z-10 flex items-center gap-3 mt-8 pt-6 border-t border-white/5">
            <button 
              onClick={handleCancel}
              className="cyber-pill cyber-pill-cancel flex-1 py-4"
            >
              <span>{cancelLabel || 'Cancel'}</span>
            </button>
            <button 
              onClick={onConfirm}
              disabled={confirmDisabled}
              className={`cyber-pill flex-1 py-4 ${confirmDisabled ? 'opacity-20 grayscale cursor-not-allowed' : 'cyber-pill-active'}`}
            >
              <span>{confirmLabel || 'Confirm'}</span>
            </button>
          </div>
        )}

        {/* Scan line effect */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,229,255,0.015)_1px,transparent_1px)] bg-[length:100%_4px] pointer-events-none"></div>
      </div>
    </div>
  );
}
