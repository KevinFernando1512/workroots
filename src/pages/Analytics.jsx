import React, { useState } from 'react';
import { useApp } from '../data/store';
import { BarChart3, TrendingUp, Flame, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Analytics() {
  const { data } = useApp();
  const [activeTab, setActiveTab] = useState('calories');
  const [period, setPeriod] = useState('weekly');

  const tabs = [
    { key: 'calories', label: 'Calories', color: '#6C4CF1', icon: Flame },
    { key: 'workouts', label: 'Workouts', color: '#00e5ff', icon: BarChart3 },
    { key: 'habits', label: 'Habits', color: '#00ff88', icon: TrendingUp },
  ];

  const chartData = data.weeklyData[activeTab];
  const maxVal = Math.max(...chartData, 1);
  const avg = Math.round(chartData.reduce((a, b) => a + b, 0) / chartData.length);
  const activeColor = tabs.find(t => t.key === activeTab)?.color || '#6C4CF1';

  const getUnit = () => {
    switch (activeTab) {
      case 'calories': return 'kcal';
      case 'workouts': return 'sessions';
      case 'habits': return '%';
      default: return '';
    }
  };

  return (
    <div className="page-container">
      <h1 className="text-xl font-bold glow-text mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
        Analytics
      </h1>

      {/* Tab Selector */}
      <div className="flex gap-2 mb-5 animate-slide-up">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
              activeTab === tab.key
                ? 'text-white'
                : 'bg-[rgba(108,76,241,0.08)] text-[var(--color-text-secondary)] border border-[var(--color-border-glass)]'
            }`}
            style={activeTab === tab.key ? { background: `linear-gradient(135deg, ${tab.color}, ${tab.color}aa)` } : {}}
          >
            <tab.icon size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Period Selector */}
      <div className="flex items-center justify-between mb-5 animate-slide-up" style={{ animationDelay: '0.05s' }}>
        <div className="flex gap-1">
          {['daily', 'weekly', 'monthly'].map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1 rounded-full text-[10px] font-medium transition-all uppercase tracking-wider ${
                period === p
                  ? 'gradient-purple text-white'
                  : 'text-[var(--color-text-dim)] hover:text-[var(--color-text-secondary)]'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-[var(--color-text-dim)]">
          <button className="p-1 hover:text-[var(--color-text-secondary)] transition-all"><ChevronLeft size={16} /></button>
          <span className="text-xs">This Week</span>
          <button className="p-1 hover:text-[var(--color-text-secondary)] transition-all"><ChevronRight size={16} /></button>
        </div>
      </div>

      {/* Main Chart */}
      <div className="glass-card-static p-5 mb-5 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <div className="flex items-end justify-between gap-3 h-44 mb-3">
          {chartData.map((val, i) => {
            const height = maxVal > 0 ? (val / maxVal) * 100 : 0;
            const isToday = i === new Date().getDay() - 1 || (new Date().getDay() === 0 && i === 6);
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <p className="text-[9px] font-semibold" style={{ color: activeColor }}>
                  {val}
                </p>
                <div
                  className="w-full rounded-t-lg relative overflow-hidden transition-all duration-700"
                  style={{ height: `${Math.max(height, 5)}%`, minHeight: '4px' }}
                >
                  <div
                    className="absolute inset-0 rounded-t-lg transition-all"
                    style={{
                      background: isToday
                        ? `linear-gradient(180deg, ${activeColor}, ${activeColor}60)`
                        : `${activeColor}35`,
                      boxShadow: isToday ? `0 0 15px ${activeColor}40` : 'none'
                    }}
                  />
                </div>
                <p className={`text-[10px] ${isToday ? 'font-bold' : ''}`} style={{ color: isToday ? activeColor : 'var(--color-text-dim)' }}>
                  {data.weeklyData.labels[i]}
                </p>
              </div>
            );
          })}
        </div>

        {/* Average Line */}
        <div className="flex items-center gap-2 pt-3 border-t border-[var(--color-border-glass)]">
          <div className="w-4 h-[2px] rounded-full" style={{ background: activeColor }} />
          <span className="text-[10px] text-[var(--color-text-dim)]">
            Avg: <span className="font-semibold" style={{ color: activeColor }}>{avg} {getUnit()}</span>
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-3 mb-5 animate-slide-up" style={{ animationDelay: '0.15s' }}>
        <div className="glass-card-static p-4 text-center">
          <p className="text-[10px] text-[var(--color-text-dim)] uppercase tracking-wider mb-1" style={{ fontFamily: 'Orbitron, sans-serif' }}>Best Day</p>
          <p className="text-2xl font-bold" style={{ color: activeColor, fontFamily: 'Orbitron, sans-serif' }}>
            {Math.max(...chartData)}
          </p>
          <p className="text-[10px] text-[var(--color-text-dim)]">{getUnit()}</p>
        </div>
        <div className="glass-card-static p-4 text-center">
          <p className="text-[10px] text-[var(--color-text-dim)] uppercase tracking-wider mb-1" style={{ fontFamily: 'Orbitron, sans-serif' }}>Total</p>
          <p className="text-2xl font-bold" style={{ color: activeColor, fontFamily: 'Orbitron, sans-serif' }}>
            {chartData.reduce((a, b) => a + b, 0)}
          </p>
          <p className="text-[10px] text-[var(--color-text-dim)]">{getUnit()}</p>
        </div>
        <div className="glass-card-static p-4 text-center">
          <p className="text-[10px] text-[var(--color-text-dim)] uppercase tracking-wider mb-1" style={{ fontFamily: 'Orbitron, sans-serif' }}>Streak</p>
          <p className="text-2xl font-bold text-[var(--color-orange-accent)]" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            {data.streak}
          </p>
          <p className="text-[10px] text-[var(--color-text-dim)]">days</p>
        </div>
        <div className="glass-card-static p-4 text-center">
          <p className="text-[10px] text-[var(--color-text-dim)] uppercase tracking-wider mb-1" style={{ fontFamily: 'Orbitron, sans-serif' }}>Consistency</p>
          <p className="text-2xl font-bold text-[var(--color-green-accent)]" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            {Math.round((chartData.filter(v => v > 0).length / chartData.length) * 100)}%
          </p>
          <p className="text-[10px] text-[var(--color-text-dim)]">this week</p>
        </div>
      </div>

      {/* Trend Insight */}
      <div className="quest-card p-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp size={14} className="text-[var(--color-green-accent)]" />
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-green-accent)]" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Weekly Insight
          </p>
        </div>
        <p className="text-sm text-[var(--color-text-secondary)]">
          {activeTab === 'calories'
            ? `You're averaging ${avg} kcal/day. ${avg > data.calories.goal ? 'Consider reducing portion sizes.' : 'You\'re on track with your goals!'}`
            : activeTab === 'workouts'
            ? `${avg} workouts per day avg. ${avg >= 3 ? 'Excellent training consistency!' : 'Try to increase your session frequency.'}`
            : `${avg}% habit completion rate. ${avg >= 80 ? 'Outstanding discipline!' : 'Small improvements daily lead to big results.'}`
          }
        </p>
      </div>
    </div>
  );
}
