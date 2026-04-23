import React, { useState } from 'react';
import { useApp } from '../data/store';
import { Trophy, Lock, Star, Sparkles } from 'lucide-react';

export default function Achievements() {
  const { data } = useApp();
  const [filter, setFilter] = useState('all');
  const [selectedBadge, setSelectedBadge] = useState(null);

  const unlocked = data.achievements.filter(a => a.unlocked);
  const locked = data.achievements.filter(a => !a.unlocked);

  const filtered = filter === 'all' ? data.achievements
    : filter === 'unlocked' ? unlocked
    : locked;

  return (
    <div className="page-container">
      <h1 className="text-xl font-bold glow-text mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
        Achievements
      </h1>
      <p className="text-sm text-[var(--color-text-dim)] mb-5">
        <span className="text-[var(--color-gold-accent)] font-semibold">{unlocked.length}</span> / {data.achievements.length} unlocked
      </p>

      {/* Filter */}
      <div className="flex gap-2 mb-5 animate-slide-up">
        {[
          { key: 'all', label: 'All' },
          { key: 'unlocked', label: `Unlocked (${unlocked.length})` },
          { key: 'locked', label: `Locked (${locked.length})` },
        ].map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              filter === f.key
                ? 'gradient-purple text-white'
                : 'bg-[rgba(108,76,241,0.1)] text-[var(--color-text-secondary)] border border-[var(--color-border-glass)]'
            }`}
          >{f.label}</button>
        ))}
      </div>

      {/* Badge Grid */}
      <div className="grid grid-cols-2 gap-3 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        {filtered.map((achievement, i) => (
          <button
            key={achievement.id}
            onClick={() => setSelectedBadge(selectedBadge?.id === achievement.id ? null : achievement)}
            className={`badge-card ${achievement.unlocked ? 'unlocked' : 'locked'} p-4 transition-all text-left`}
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <div className={`text-3xl mb-2 ${achievement.unlocked ? 'animate-float' : ''}`}>
              {achievement.icon}
            </div>
            <p className={`text-sm font-semibold mb-0.5 ${
              achievement.unlocked ? 'text-[var(--color-gold-accent)]' : 'text-[var(--color-text-dim)]'
            }`}>
              {achievement.name}
            </p>
            <p className="text-[10px] text-[var(--color-text-dim)] mb-2">
              {achievement.desc}
            </p>

            {achievement.unlocked ? (
              <div className="flex items-center gap-1">
                <Star size={10} className="text-[var(--color-gold-accent)]" fill="var(--color-gold-accent)" />
                <span className="text-[9px] text-[var(--color-gold-accent)]">
                  {achievement.date}
                </span>
              </div>
            ) : (
              <div>
                <div className="stat-bar-track mb-1" style={{ height: '4px' }}>
                  <div
                    className="stat-bar-fill gradient-gold"
                    style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5">
                    <Lock size={9} className="text-[var(--color-text-dim)]" />
                    <span className="text-[9px] text-[var(--color-text-dim)]">
                      {achievement.progress}/{achievement.target}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Selected Badge Detail */}
      {selectedBadge && (
        <div className="fixed inset-0 z-50 flex items-center justify-center modal-overlay animate-fade-in" onClick={() => setSelectedBadge(null)}>
          <div className="modal-content p-8 mx-4 text-center max-w-sm" onClick={(e) => e.stopPropagation()}>
            <div className={`text-6xl mb-4 ${selectedBadge.unlocked ? 'animate-badge-unlock' : ''}`}>
              {selectedBadge.icon}
            </div>
            {selectedBadge.unlocked && (
              <div className="flex items-center justify-center gap-1 mb-2">
                <Sparkles size={14} className="text-[var(--color-gold-accent)]" />
                <span className="text-xs text-[var(--color-gold-accent)] font-semibold uppercase tracking-wider" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  Unlocked
                </span>
                <Sparkles size={14} className="text-[var(--color-gold-accent)]" />
              </div>
            )}
            <h3 className="text-xl font-bold mb-2" style={{
              fontFamily: 'Orbitron, sans-serif',
              color: selectedBadge.unlocked ? 'var(--color-gold-accent)' : 'var(--color-text-dim)'
            }}>
              {selectedBadge.name}
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)] mb-4">{selectedBadge.desc}</p>

            {selectedBadge.unlocked ? (
              <p className="text-xs text-[var(--color-text-dim)]">
                Achieved on {selectedBadge.date}
              </p>
            ) : (
              <div>
                <div className="stat-bar-track mb-2">
                  <div
                    className="stat-bar-fill gradient-gold"
                    style={{ width: `${(selectedBadge.progress / selectedBadge.target) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-[var(--color-text-dim)]">
                  Progress: {selectedBadge.progress} / {selectedBadge.target}
                </p>
              </div>
            )}

            <button onClick={() => setSelectedBadge(null)} className="btn-secondary mt-6">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
