import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './data/store';
import BottomNav from './components/BottomNav';

import Dashboard from './pages/Dashboard';
import FoodTracker from './pages/FoodTracker';
import WorkoutTracker from './pages/WorkoutTracker';
import HabitTracker from './pages/HabitTracker';
import Goals from './pages/Goals';
import Analytics from './pages/Analytics';
import Achievements from './pages/Achievements';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import SystemStatus from './components/SystemStatus';

function AuthGuard({ children }) {
  const { currentUser } = useApp();
  if (!currentUser) return <Navigate to="/login" replace />;
  return children;
}

function MainLayout() {
  const { currentUser } = useApp();
  return (
    <div className="relative min-h-screen">
      <SystemStatus />
      <main className="relative z-10 animate-fade-in">
        <Routes>
          <Route path="/" element={<AuthGuard><Dashboard /></AuthGuard>} />
          <Route path="/food" element={<AuthGuard><FoodTracker /></AuthGuard>} />
          <Route path="/workouts" element={<AuthGuard><WorkoutTracker /></AuthGuard>} />
          <Route path="/habits" element={<AuthGuard><HabitTracker /></AuthGuard>} />
          <Route path="/goals" element={<AuthGuard><Goals /></AuthGuard>} />
          <Route path="/analytics" element={<AuthGuard><Analytics /></AuthGuard>} />
          <Route path="/achievements" element={<AuthGuard><Achievements /></AuthGuard>} />
          <Route path="/profile" element={<AuthGuard><Profile /></AuthGuard>} />
          <Route path="/login" element={currentUser ? <Navigate to="/" /> : <Login />} />
          <Route path="/register" element={currentUser ? <Navigate to="/" /> : <Register />} />
        </Routes>
      </main>
      {currentUser && <BottomNav />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <MainLayout />
      </BrowserRouter>
    </AppProvider>
  );
}
