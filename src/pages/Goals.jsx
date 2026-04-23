import React, { useState } from 'react';
import { useApp } from '../data/store';
import Modal from '../components/Modal';
import { Plus, Target, ChevronRight, Trophy, Zap } from 'lucide-react';

export default function Goals() {
  const { data, addGoal } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('all');
  const [form, setForm] = useState({ name: '', target: '', unit: 'reps', type: 'short', category: 'strength', icon: '🎯' });

  const icons = ['🎯', '⚖️', '💪', '🏃', '🔥', '🧘', '📈', '⚡'];
  const filteredGoals = filter === 'all' ? data.goals : data.goals.filter(g => g.type === filter);

  const handleAdd = () => {
    if (!form.name.trim() || !form.target) return;
    addGoal({
      name: form.name.trim(),
      target: parseInt(form.target),
      unit: form.unit,
      type: form.type,
      category: form.category,
      icon: form.icon
    });
    setForm({ name: '', target: '', unit: 'reps', type: 'short', category: 'strength', icon: '🎯' });
    setShowModal(false);
  };

  return (
    <div className="page-container">
      <h1 className="text-xl font-bold glow-text mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
        Mission Board
      </h1>

      {/* Filter */}
      <div className="flex gap-2 mb-5 animate-slide-up">
        {[
          { key: 'all', label: 'All Missions' },
          { key: 'short', label: 'Short Term' },
          { key: 'long', label: 'Long Term' },
        ].map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              filter === f.key
                ? 'gradient-purple text-white'
                : 'bg-[rgba(108,76,241,0.1)] text-[var(--color-text-secondary)] border border-[var(--color-border-glass)]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Goals List */}
      <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        {filteredGoals.map((goal) => {
          const percent = goal.target > 0 ? Math.round((goal.current / goal.target) * 100) : 0;
          const isComplete = percent >= 100;

          return (
            <div key={goal.id} className="glass-card-static p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                  isComplete ? 'gradient-green' : 'bg-[rgba(108,76,241,0.15)]'
                }`}>
                  {isComplete ? <Trophy size={20} className="text-black" /> : goal.icon}
                </div>
                <div className="flex-1">
                  <p className={`text-sm font-semibold ${isComplete ? 'text-[var(--color-green-accent)]' : ''}`}>
                    {goal.name}
                  </p>
                  <p className="text-[10px] text-[var(--color-text-dim)] uppercase tracking-wider">
                    {goal.type === 'long' ? '⏳ Long Term' : '⚡ Short Term'} • {goal.category}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold" style={{ fontFamily: 'Orbitron, sans-serif', color: isComplete ? 'var(--color-green-accent)' : 'var(--color-purple-light)' }}>
                    {Math.min(percent, 100)}%
                  </p>
                </div>
              </div>

              {/* Progress Bar with Milestones */}
              <div className="relative">
                <div className="stat-bar-track">
                  <div
                    className={`stat-bar-fill ${isComplete ? 'gradient-green' : 'gradient-purple'}`}
                    style={{ width: `${Math.min(percent, 100)}%` }}
                  />
                </div>
                {/* Milestone Markers */}
                <div className="flex justify-between mt-1">
                  {[0, 25, 50, 75, 100].map(m => (
                    <div key={m} className="flex flex-col items-center">
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        percent >= m ? 'bg-[var(--color-purple-light)]' : 'bg-[var(--color-text-dim)]'
                      }`} style={percent >= m ? { boxShadow: '0 0 4px var(--color-purple-glow)' } : {}} />
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-0.5">
                  <p className="text-[9px] text-[var(--color-text-dim)]">0</p>
                  <p className="text-[9px] text-[var(--color-text-dim)]">{goal.current}{goal.unit} / {goal.target}{goal.unit}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* FAB */}
      <button onClick={() => setShowModal(true)} className="fab">
        <Plus size={24} />
      </button>

      {/* Add Goal Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="New Mission">
        <div className="space-y-4">
          <div>
            <label className="text-xs text-[var(--color-text-dim)] mb-1 block">Mission Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Run 10km"
              className="input-glass"
            />
          </div>
          <div>
            <label className="text-xs text-[var(--color-text-dim)] mb-2 block">Icon</label>
            <div className="flex flex-wrap gap-2">
              {icons.map(icon => (
                <button
                  key={icon}
                  onClick={() => setForm({ ...form, icon })}
                  className={`w-10 h-10 rounded-xl text-lg flex items-center justify-center transition-all ${
                    form.icon === icon ? 'gradient-purple scale-110' : 'bg-[rgba(108,76,241,0.1)] border border-[var(--color-border-glass)]'
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-[var(--color-text-dim)] mb-1 block">Target</label>
              <input
                type="number"
                value={form.target}
                onChange={(e) => setForm({ ...form, target: e.target.value })}
                placeholder="100"
                className="input-glass"
              />
            </div>
            <div>
              <label className="text-xs text-[var(--color-text-dim)] mb-1 block">Unit</label>
              <select
                value={form.unit}
                onChange={(e) => setForm({ ...form, unit: e.target.value })}
                className="input-glass"
              >
                <option value="reps">Reps</option>
                <option value="kg">kg</option>
                <option value="km">km</option>
                <option value="min">Minutes</option>
                <option value="days">Days</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs text-[var(--color-text-dim)] mb-2 block">Duration</label>
            <div className="grid grid-cols-2 gap-2">
              {['short', 'long'].map(t => (
                <button
                  key={t}
                  onClick={() => setForm({ ...form, type: t })}
                  className={`p-2.5 rounded-xl text-xs font-medium transition-all ${
                    form.type === t
                      ? 'gradient-purple text-white'
                      : 'bg-[rgba(108,76,241,0.1)] text-[var(--color-text-secondary)] border border-[var(--color-border-glass)]'
                  }`}
                >
                  {t === 'short' ? '⚡ Short Term' : '⏳ Long Term'}
                </button>
              ))}
            </div>
          </div>
          <button onClick={handleAdd} className="btn-primary w-full">
            Create Mission
          </button>
        </div>
      </Modal>
    </div>
  );
}
