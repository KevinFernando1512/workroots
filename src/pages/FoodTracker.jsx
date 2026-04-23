import React, { useState, useMemo } from 'react';
import { useApp, MEAL_CATEGORIES, getAutoCategory, aiSearchFoods } from '../data/store';
import { Search, Plus, Apple, Scale, Crosshair, Pill, Clock, X } from 'lucide-react';
import Modal from '../components/Modal';

export default function FoodTracker() {
  const { data, addMeal, addSupplement, totalCalories, getMealsByCategory, getCategoryCalories } = useApp();
  const [showMealModal, setShowMealModal] = useState(false);
  const [showSupplementModal, setShowSupplementModal] = useState(false);
  const [search, setSearch] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedFood, setSelectedFood] = useState(null);
  const [category, setCategory] = useState(getAutoCategory());
  const [activeTab, setActiveTab] = useState('all');

  // Supplement form
  const [suppForm, setSuppForm] = useState({ name: '', dosage: '', time: 'morning' });

  // AI fuzzy search
  const filteredFood = useMemo(() => aiSearchFoods(search), [search]);

  const handleAddMeal = () => {
    if (!selectedFood) return;
    addMeal({
      food_name: selectedFood.name,
      quantity,
      calories_per_unit: selectedFood.calories_per_unit,
      total_calories: quantity * selectedFood.calories_per_unit,
      unit: selectedFood.unit,
      category
    });
    setShowMealModal(false);
    setSearch('');
    setSelectedFood(null);
    setQuantity(1);
    setCategory(getAutoCategory());
  };

  const handleAddSupplement = () => {
    if (!suppForm.name) return;
    addSupplement({
      name: suppForm.name,
      dosage: suppForm.dosage,
      time: suppForm.time
    });
    setShowSupplementModal(false);
    setSuppForm({ name: '', dosage: '', time: 'morning' });
  };

  const displayMeals = activeTab === 'all' ? [...(data.calories?.meals || [])].reverse() : getMealsByCategory(activeTab).reverse();

  return (
    <div className="page-container relative no-scrollbar">
      <div className="status-header text-cyan tracking-[0.8em] mb-8">
         [ FUEL MATRIX ]
      </div>

      {/* Energy HUD Card */}
      <div className="liquid-glass hologram-card p-6 mb-8 animate-slide-up">
        <div className="flex items-center justify-between mb-6">
           <div>
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/40 mb-1">Total Energy</p>
              <h1 className="text-3xl font-black uppercase tracking-tight" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                {totalCalories} <span className="text-sm text-cyan ml-1">KCAL</span>
              </h1>
           </div>
           <div className="w-14 h-14 rounded-2xl bg-cyan/10 border border-cyan/30 flex items-center justify-center">
              <Apple size={28} className="text-cyan" />
           </div>
        </div>
        
        <div className="flex items-center justify-between text-[8px] font-black uppercase tracking-[0.2em] text-white/40 px-1">
           <span>Cap: {data.profile.dailyCalorieGoal} KCAL</span>
           <span className="text-cyan">{Math.round((totalCalories / data.profile.dailyCalorieGoal) * 100)}%</span>
        </div>
        <div className="w-full h-1.5 bg-white/5 rounded-full mt-2 overflow-hidden border border-white/5">
           <div className="h-full bg-gradient-to-r from-cyan/60 to-cyan shadow-[0_0_15px_rgba(0,229,255,0.8)] transition-all duration-700" style={{ width: `${Math.min(100, (totalCalories / data.profile.dailyCalorieGoal)*100)}%` }}></div>
        </div>
      </div>

      {/* ── Category Calorie Breakdown ── */}
      <div className="grid grid-cols-2 gap-3 mb-8 animate-slide-up" style={{ animationDelay: '0.05s' }}>
        {MEAL_CATEGORIES.map(cat => {
          const catCal = getCategoryCalories(cat.key);
          const catMeals = getMealsByCategory(cat.key);
          return (
            <div key={cat.key} className="liquid-glass p-4 flex flex-col group hover:border-cyan/20 transition-all">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">{cat.icon}</span>
                <span className="text-[9px] font-black uppercase tracking-wider text-white/50">{cat.label}</span>
              </div>
              <p className="text-lg font-black" style={{ fontFamily: 'Orbitron, sans-serif', color: cat.color }}>
                {catCal} <span className="text-[8px] text-white/30">kcal</span>
              </p>
              <p className="text-[7px] font-black text-white/20 uppercase tracking-widest mt-1">{catMeals.length} items</p>
            </div>
          );
        })}
      </div>

      {/* ── Category Filter Tabs ── */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto no-scrollbar animate-slide-up pb-1" style={{ animationDelay: '0.1s' }}>
        <button onClick={() => setActiveTab('all')} className={`category-tab ${activeTab === 'all' ? 'active' : ''}`}>All</button>
        {MEAL_CATEGORIES.map(cat => (
          <button key={cat.key} onClick={() => setActiveTab(cat.key)} className={`category-tab ${activeTab === cat.key ? 'active' : ''}`}>
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>

      {/* ── Meal Logs ── */}
      <div className="space-y-3 mb-8 animate-slide-up" style={{ animationDelay: '0.15s' }}>
        {displayMeals.length === 0 ? (
          <div className="liquid-glass p-10 text-center text-white/20 border-dashed border-white/10 uppercase font-black text-[9px] tracking-widest">
             No fuel logged {activeTab !== 'all' ? `for ${MEAL_CATEGORIES.find(c => c.key === activeTab)?.label}` : 'yet'}
          </div>
        ) : (
          displayMeals.map((meal) => {
            const catInfo = MEAL_CATEGORIES.find(c => c.key === meal.category);
            return (
              <div key={meal.id} className="liquid-glass p-4 border-white/5 flex items-center justify-between group hover:border-cyan/20 animate-fade-in">
                 <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-sm">
                       {catInfo?.icon || '🍽️'}
                    </div>
                    <div>
                       <h4 className="text-sm font-black uppercase text-white tracking-tight">{meal.food_name}</h4>
                       <p className="text-[8px] font-black text-white/30 uppercase tracking-widest">{meal.quantity} {meal.unit} · {catInfo?.label || meal.category}</p>
                    </div>
                 </div>
                 <div className="text-right">
                    <p className="text-base font-black text-cyan" style={{ fontFamily: 'Orbitron, sans-serif' }}>+{meal.total_calories}</p>
                    <p className="text-[7px] font-black text-white/20 uppercase tracking-widest">kcal</p>
                 </div>
              </div>
            );
          })
        )}
      </div>

      {/* ── Supplements Section ── */}
      <div className="mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-purple px-2 flex items-center gap-2">
            <Pill size={14} /> Capsules & Tablets
          </h2>
          <button onClick={() => setShowSupplementModal(true)} className="text-[8px] font-black uppercase tracking-widest text-cyan/60 hover:text-cyan transition-colors flex items-center gap-1">
            <Plus size={12} /> Add
          </button>
        </div>
        
        {(data.supplements || []).length === 0 ? (
          <div className="liquid-glass p-6 text-center text-white/20 border-dashed border-white/10 uppercase font-black text-[8px] tracking-widest">
             No supplements logged
          </div>
        ) : (
          <div className="space-y-2">
            {[...(data.supplements || [])].reverse().map(supp => (
              <div key={supp.id} className="liquid-glass p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-purple/10 border border-purple/20 flex items-center justify-center">
                    <Pill size={14} className="text-purple" />
                  </div>
                  <div>
                    <p className="text-sm font-black uppercase text-white tracking-tight">{supp.name}</p>
                    <p className="text-[8px] font-black text-white/30 uppercase tracking-widest">{supp.dosage}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[9px] font-black text-purple">{MEAL_CATEGORIES.find(c => c.key === supp.time)?.label || supp.time}</p>
                  <p className="text-[7px] font-black text-white/20 uppercase">{MEAL_CATEGORIES.find(c => c.key === supp.time)?.icon}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── FABs ── */}
      <button 
        onClick={() => { setCategory(getAutoCategory()); setShowMealModal(true); }} 
        className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-cyan text-midnight flex items-center justify-center shadow-[0_10px_30px_rgba(0,229,255,0.4)] hover:scale-110 active:scale-95 transition-all z-30"
      >
        <Plus size={28} />
      </button>

      {/* ── Add Meal Modal ── */}
      <Modal 
        isOpen={showMealModal} 
        onClose={() => setShowMealModal(false)} 
        title="Fuel Induction"
        showActions
        confirmLabel="Confirm"
        cancelLabel="Cancel"
        onConfirm={handleAddMeal}
        onCancel={() => setShowMealModal(false)}
        confirmDisabled={!selectedFood}
      >
         <div className="space-y-5">
            {/* AI Auto-Category Selection */}
            <div>
              <label className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-2 block">
                Meal Time <span className="text-cyan/40">(AI Auto-Detected)</span>
              </label>
              <div className="grid grid-cols-4 gap-2">
                {MEAL_CATEGORIES.map(cat => (
                  <button 
                    key={cat.key}
                    type="button"
                    onClick={() => setCategory(cat.key)}
                    className={`py-2 px-1 rounded-xl text-[8px] font-black uppercase text-center transition-all ${
                      category === cat.key 
                        ? 'bg-cyan/15 border border-cyan/40 text-cyan shadow-[0_0_10px_rgba(0,229,255,0.15)]' 
                        : 'bg-white/5 border border-white/5 text-white/30'
                    }`}
                  >
                    <div className="text-lg mb-0.5">{cat.icon}</div>
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* AI Food Search */}
            <div className="relative">
               <label className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-2 block">
                 Search Food <span className="text-cyan/40">(AI Matched)</span>
               </label>
               <input 
                 className="input-noir pl-10"
                 value={search}
                 onChange={e => { setSearch(e.target.value); setSelectedFood(null); }}
                 placeholder="Type any food name..."
               />
               <Search className="absolute left-3 top-[2.2rem] opacity-30 text-cyan" size={16} />
               
               {search && !selectedFood && (
                 <div className="absolute top-full left-0 right-0 mt-2 p-1 bg-[#0a0b12] border border-white/10 rounded-2xl z-50 max-h-40 overflow-y-auto no-scrollbar shadow-2xl">
                    {filteredFood.length > 0 ? filteredFood.slice(0, 8).map(f => (
                      <button 
                        key={f.name}
                        onClick={() => { setSelectedFood(f); setSearch(f.name); setCategory(f.category || category); }}
                        className="w-full p-3 text-left hover:bg-white/5 transition-all flex items-center justify-between rounded-xl"
                      >
                         <span className="text-[9px] font-black uppercase tracking-widest">{f.name}</span>
                         <span className="text-[8px] font-black text-cyan/40">{f.calories_per_unit} / {f.unit}</span>
                      </button>
                    )) : (
                      <p className="p-3 text-center text-[9px] font-black text-white/20 uppercase">No match found</p>
                    )}
                 </div>
               )}
            </div>

            {/* Quantity & Calories */}
            <div className="grid grid-cols-2 gap-3">
               <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-2 block">
                    Qty ({selectedFood?.unit || 'Units'})
                  </label>
                  <div className="relative">
                    <input 
                      type="number"
                      className="input-noir pl-10 font-bold"
                      value={quantity}
                      onChange={e => setQuantity(parseInt(e.target.value) || 1)}
                    />
                    <Scale className="absolute left-3 top-1/2 -translate-y-1/2 opacity-30 text-cyan" size={14} />
                  </div>
               </div>
               <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-2 block">Energy Yield</label>
                  <div className="h-[3.3rem] flex items-center px-4 bg-white/5 border border-white/5 rounded-2xl">
                     <p className="text-xl font-black text-cyan" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                        {selectedFood ? quantity * selectedFood.calories_per_unit : 0}
                     </p>
                     <span className="text-[8px] text-white/30 ml-1 uppercase">kcal</span>
                  </div>
               </div>
            </div>
         </div>
      </Modal>

      {/* ── Add Supplement Modal ── */}
      <Modal 
        isOpen={showSupplementModal} 
        onClose={() => setShowSupplementModal(false)} 
        title="Log Supplement"
        showActions
        confirmLabel="Add"
        cancelLabel="Cancel"
        onConfirm={handleAddSupplement}
        onCancel={() => setShowSupplementModal(false)}
        confirmDisabled={!suppForm.name}
      >
        <div className="space-y-5">
          <div>
            <label className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-2 block">Supplement Name</label>
            <input 
              className="input-noir"
              value={suppForm.name}
              onChange={e => setSuppForm({ ...suppForm, name: e.target.value })}
              placeholder="e.g. Vitamin D, Omega-3..."
            />
          </div>
          <div>
            <label className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-2 block">Dosage</label>
            <input 
              className="input-noir"
              value={suppForm.dosage}
              onChange={e => setSuppForm({ ...suppForm, dosage: e.target.value })}
              placeholder="e.g. 500mg, 1 tablet..."
            />
          </div>
          <div>
            <label className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-2 block">Time Taken</label>
            <div className="grid grid-cols-4 gap-2">
              {MEAL_CATEGORIES.map(cat => (
                <button 
                  key={cat.key}
                  type="button"
                  onClick={() => setSuppForm({ ...suppForm, time: cat.key })}
                  className={`py-2 px-1 rounded-xl text-[8px] font-black uppercase text-center transition-all ${
                    suppForm.time === cat.key 
                      ? 'bg-purple/15 border border-purple/40 text-purple' 
                      : 'bg-white/5 border border-white/5 text-white/30'
                  }`}
                >
                  <div className="text-base mb-0.5">{cat.icon}</div>
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
