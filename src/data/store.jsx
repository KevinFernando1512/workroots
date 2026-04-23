import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const STORAGE_KEY = 'arise_app_vault_noir';
const SESSION_EXPIRY_DAYS = 30;

const inspirationalQuotes = [
  { text: "It accurately describes my life. I'm always level 1 but the monsters I face are always level 100.", author: "Sung Jin-Woo" },
  { text: "The System has chosen you. Now you must choose to survive.", author: "Architect" },
  { text: "Your limit? I don't have such a thing.", author: "Sung Jin-Woo" },
  { text: "I will protect my family, even if it means the whole world becomes my enemy.", author: "Sung Jin-Woo" },
  { text: "The only thing that stays the same is that everything changes.", author: "E-Rank Saying" },
  { text: "I'm not doing this because I want to. I'm doing this because I have to.", author: "Sung Jin-Woo" },
  { text: "If you want to live, you have to become strong.", author: "Shadow Sovereign" }
];

// ── Expanded AI Food Database (~50 common foods) ──
export const FOOD_DATABASE = [
  // Breakfast
  { name: 'Egg (Boiled)', calories_per_unit: 78, unit: 'piece', category: 'morning' },
  { name: 'Egg (Fried)', calories_per_unit: 92, unit: 'piece', category: 'morning' },
  { name: 'Oats', calories_per_unit: 389, unit: '100g', category: 'morning' },
  { name: 'Milk', calories_per_unit: 149, unit: 'glass', category: 'morning' },
  { name: 'Bread (White)', calories_per_unit: 79, unit: 'slice', category: 'morning' },
  { name: 'Bread (Brown)', calories_per_unit: 73, unit: 'slice', category: 'morning' },
  { name: 'Peanut Butter', calories_per_unit: 94, unit: 'tbsp', category: 'morning' },
  { name: 'Banana', calories_per_unit: 105, unit: 'piece', category: 'morning' },
  { name: 'Apple', calories_per_unit: 95, unit: 'piece', category: 'morning' },
  { name: 'Idli', calories_per_unit: 39, unit: 'piece', category: 'morning' },
  { name: 'Dosa', calories_per_unit: 168, unit: 'piece', category: 'morning' },
  { name: 'Upma', calories_per_unit: 210, unit: 'bowl', category: 'morning' },
  { name: 'Poha', calories_per_unit: 180, unit: 'bowl', category: 'morning' },
  { name: 'Paratha', calories_per_unit: 260, unit: 'piece', category: 'morning' },
  // Lunch / Afternoon
  { name: 'Rice (White)', calories_per_unit: 206, unit: 'cup', category: 'afternoon' },
  { name: 'Rice (Brown)', calories_per_unit: 216, unit: 'cup', category: 'afternoon' },
  { name: 'Chicken Breast', calories_per_unit: 165, unit: '100g', category: 'afternoon' },
  { name: 'Chicken Curry', calories_per_unit: 243, unit: 'bowl', category: 'afternoon' },
  { name: 'Dal (Lentils)', calories_per_unit: 180, unit: 'bowl', category: 'afternoon' },
  { name: 'Roti / Chapati', calories_per_unit: 120, unit: 'piece', category: 'afternoon' },
  { name: 'Paneer (100g)', calories_per_unit: 265, unit: '100g', category: 'afternoon' },
  { name: 'Fish Curry', calories_per_unit: 200, unit: 'bowl', category: 'afternoon' },
  { name: 'Sambar', calories_per_unit: 130, unit: 'bowl', category: 'afternoon' },
  { name: 'Curd / Yogurt', calories_per_unit: 98, unit: 'cup', category: 'afternoon' },
  { name: 'Salad (Mixed)', calories_per_unit: 45, unit: 'bowl', category: 'afternoon' },
  // Snacks
  { name: 'Tea (with Milk)', calories_per_unit: 50, unit: 'cup', category: 'evening_snack' },
  { name: 'Coffee', calories_per_unit: 30, unit: 'cup', category: 'evening_snack' },
  { name: 'Biscuits', calories_per_unit: 45, unit: 'piece', category: 'evening_snack' },
  { name: 'Samosa', calories_per_unit: 262, unit: 'piece', category: 'evening_snack' },
  { name: 'Vada Pav', calories_per_unit: 290, unit: 'piece', category: 'evening_snack' },
  { name: 'Almonds', calories_per_unit: 7, unit: 'piece', category: 'evening_snack' },
  { name: 'Peanuts', calories_per_unit: 161, unit: '28g', category: 'evening_snack' },
  { name: 'Protein Bar', calories_per_unit: 200, unit: 'bar', category: 'evening_snack' },
  { name: 'Protein Shake', calories_per_unit: 120, unit: 'scoop', category: 'evening_snack' },
  { name: 'Fruit Juice', calories_per_unit: 110, unit: 'glass', category: 'evening_snack' },
  { name: 'Dark Chocolate', calories_per_unit: 170, unit: '30g', category: 'evening_snack' },
  // Night / Dinner
  { name: 'Biryani (Chicken)', calories_per_unit: 490, unit: 'plate', category: 'night' },
  { name: 'Biryani (Veg)', calories_per_unit: 380, unit: 'plate', category: 'night' },
  { name: 'Egg Curry', calories_per_unit: 220, unit: 'bowl', category: 'night' },
  { name: 'Naan', calories_per_unit: 262, unit: 'piece', category: 'night' },
  { name: 'Pizza Slice', calories_per_unit: 285, unit: 'slice', category: 'night' },
  { name: 'Burger', calories_per_unit: 354, unit: 'piece', category: 'night' },
  { name: 'Pasta', calories_per_unit: 350, unit: 'bowl', category: 'night' },
  { name: 'Fried Rice', calories_per_unit: 350, unit: 'plate', category: 'night' },
  { name: 'Soup', calories_per_unit: 100, unit: 'bowl', category: 'night' },
  { name: 'Khichdi', calories_per_unit: 200, unit: 'bowl', category: 'night' },
  { name: 'Curd Rice', calories_per_unit: 210, unit: 'bowl', category: 'night' },
  { name: 'Milk (Night)', calories_per_unit: 149, unit: 'glass', category: 'night' },
];

// ── AI: Detect meal category by time of day ──
export function getAutoCategory() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 15) return 'afternoon';
  if (hour >= 15 && hour < 19) return 'evening_snack';
  return 'night';
}

export const MEAL_CATEGORIES = [
  { key: 'morning', label: 'Morning', icon: '🌅', color: '#ffd700' },
  { key: 'afternoon', label: 'Afternoon', icon: '☀️', color: '#00ff88' },
  { key: 'evening_snack', label: 'Eve Snack', icon: '🌆', color: '#ff7b00' },
  { key: 'night', label: 'Night', icon: '🌙', color: '#a78bfa' },
];

// ── AI: Fuzzy search scoring ──
export function aiSearchFoods(query) {
  if (!query || query.trim().length === 0) return [];
  const q = query.toLowerCase().trim();
  
  return FOOD_DATABASE
    .map(food => {
      const name = food.name.toLowerCase();
      let score = 0;
      if (name === q) score = 100;
      else if (name.startsWith(q)) score = 80;
      else if (name.includes(q)) score = 60;
      else {
        // fuzzy: check if each word in query appears in name
        const words = q.split(/\s+/);
        const matched = words.filter(w => name.includes(w));
        score = (matched.length / words.length) * 40;
      }
      return { ...food, score };
    })
    .filter(f => f.score > 0)
    .sort((a, b) => b.score - a.score);
}

const defaultUserData = {
  profile: {
    name: "Hunter",
    level: 1,
    xp: 0,
    xpToNext: 500,
    title: "E-Rank Hunter",
    avatar: null,
    joinDate: new Date().toISOString().split('T')[0],
    weight: 70,
    height: 175,
    goal: "Maintenance",
    dailyCalorieGoal: 2500,
    stats: { 
      str: 10,
      vit: 10,
      agi: 10,
      int: 10,
      per: 10
    }
  },
  calories: {
    meals: [],       // each meal now has a `category` field
    macros: { protein: 0, carbs: 0, fat: 0 }
  },
  supplements: [],   // { id, name, dosage, time, timestamp }
  workouts: [],
  habits: [],
  streak: 0,
  waterIntake: 0,
  waterGoal: 8,
  notification: null
};

export function AppProvider({ children }) {
  const [vault, setVault] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : { users: {}, currentUser: null };
    } catch {
      return { users: {}, currentUser: null };
    }
  });

  const [currentUser, setCurrentUser] = useState(vault.currentUser);
  const [sessionExpired, setSessionExpired] = useState(false);
  const rawData = (currentUser && vault.users[currentUser]) ? vault.users[currentUser] : defaultUserData;
  // Ensure supplements array always exists (migration safety)
  const data = { ...rawData, supplements: rawData.supplements || [] };

  const [todayQuote] = useState(() => {
    const idx = new Date().getDate() % inspirationalQuotes.length;
    return inspirationalQuotes[idx];
  });

  // ── 30-day session timeout check ──
  useEffect(() => {
    if (currentUser && vault.users[currentUser]) {
      const user = vault.users[currentUser];
      const lastLogin = user.lastLoginAt;
      if (lastLogin) {
        const daysSince = (Date.now() - new Date(lastLogin).getTime()) / (1000 * 60 * 60 * 24);
        if (daysSince > SESSION_EXPIRY_DAYS) {
          setSessionExpired(true);
          setCurrentUser(null);
        }
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...vault, currentUser }));
  }, [vault, currentUser]);

  const updateVault = (updatedUserData) => {
    if (!currentUser) return;
    setVault(prev => ({
      ...prev,
      users: {
        ...prev.users,
        [currentUser]: { ...prev.users[currentUser], ...updatedUserData }
      }
    }));
  };

  const setNotification = (notif) => {
    updateVault({ ...data, notification: notif });
  };

  const clearNotification = () => {
    updateVault({ ...data, notification: null });
  };

  const calculateInitialLevel = (weight, goal) => {
    const base = Math.floor(weight / 20);
    const modifier = goal === 'Muscle Gain' ? 2 : goal === 'Fat Loss' ? 1 : 0;
    return Math.max(1, base + modifier);
  };

  const register = (email, password, name, initialBody = { weight: 70, goal: 'Maintenance' }) => {
    if (vault.users[email]) return { success: false, message: "User already exists" };
    
    const startLevel = calculateInitialLevel(initialBody.weight, initialBody.goal);
    
    const newUser = {
      ...defaultUserData,
      profile: { 
        ...defaultUserData.profile, 
        name, 
        email,
        weight: initialBody.weight,
        goal: initialBody.goal,
        level: startLevel,
        xpToNext: startLevel * 500 + 500,
        title: startLevel > 5 ? "C-Rank Hunter" : "E-Rank Hunter"
      },
      password,
      lastLoginAt: new Date().toISOString()
    };
    
    setVault(prev => ({
      ...prev,
      users: { ...prev.users, [email]: newUser }
    }));
    setCurrentUser(email);
    setSessionExpired(false);
    return { success: true };
  };

  const login = (email, password) => {
    const user = vault.users[email];
    if (user && user.password === password) {
      // Update lastLoginAt
      setVault(prev => ({
        ...prev,
        users: {
          ...prev.users,
          [email]: { ...prev.users[email], lastLoginAt: new Date().toISOString() }
        }
      }));
      setCurrentUser(email);
      setSessionExpired(false);
      return { success: true };
    }
    return { success: false, message: "Invalid credentials" };
  };

  const logout = () => setCurrentUser(null);

  const applyXpChange = (prevData, xpChange) => {
    let profile = { ...prevData.profile };
    let nextXp = (profile.xp || 0) + xpChange;
    let nextLevel = profile.level || 1;
    let nextXpToNext = nextLevel * 500 + 500;

    let leveledUp = false;
    while (nextXp >= nextXpToNext) {
      nextXp -= nextXpToNext;
      nextLevel += 1;
      nextXpToNext = nextLevel * 500 + 500;
      leveledUp = true;
    }

    if (leveledUp) {
      setTimeout(() => {
        setNotification({
          type: 'LEVEL_UP',
          title: `LEVEL UP: ${nextLevel}`,
          message: `Congratulations Player, you have ascended to Level ${nextLevel}. Your stats are increasing.`
        });
      }, 500);
    }

    return {
      ...profile,
      level: nextLevel,
      xp: nextXp,
      xpToNext: nextXpToNext,
      title: nextLevel > 20 ? "S-Rank Shadow Monarch" : nextLevel > 15 ? "A-Rank Hunter" : nextLevel > 10 ? "B-Rank Hunter" : profile.title
    };
  };

  // ── Add meal with category ──
  const addMeal = (meal) => {
    updateVault({
      ...data,
      profile: applyXpChange(data, 10),
      calories: {
        ...data.calories,
        meals: [...data.calories.meals, { ...meal, id: Date.now() }]
      }
    });
  };

  // ── Add supplement ──
  const addSupplement = (supplement) => {
    updateVault({
      ...data,
      supplements: [...(data.supplements || []), { ...supplement, id: Date.now(), timestamp: new Date().toISOString() }]
    });
  };

  const toggleWorkout = (id) => {
    const workout = data.workouts.find(w => w.id === id);
    const isCompleting = !workout.done;
    updateVault({
      ...data,
      profile: applyXpChange(data, isCompleting ? 20 : -20),
      workouts: data.workouts.map(w =>
        w.id === id ? { ...w, done: !w.done } : w
      )
    });
  };

  const updateProfile = (updatedProfile) => {
    updateVault({
      ...data,
      profile: { ...data.profile, ...updatedProfile }
    });
  };

  const totalCalories = data.calories?.meals?.reduce((sum, m) => sum + (m.total_calories || 0), 0) || 0;

  // ── Category-level calorie helpers ──
  const getMealsByCategory = (cat) => (data.calories?.meals || []).filter(m => m.category === cat);
  const getCategoryCalories = (cat) => getMealsByCategory(cat).reduce((sum, m) => sum + (m.total_calories || 0), 0);

  return (
    <AppContext.Provider value={{
      data, currentUser, todayQuote, sessionExpired,
      register, login, logout, 
      addMeal, addSupplement, toggleWorkout, 
      updateProfile, setNotification, clearNotification,
      totalCalories, getMealsByCategory, getCategoryCalories
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
