import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Dumbbell, UtensilsCrossed, CheckSquare, User, Plus } from 'lucide-react';

const navItems = [
  { path: '/', icon: Home, label: 'Core' },
  { path: '/workouts', icon: Dumbbell, label: 'Train' },
  { path: '/food', icon: UtensilsCrossed, label: 'Fuel' },
  { path: '/habits', icon: CheckSquare, label: 'Quest' },
  { path: '/profile', icon: User, label: 'Self' },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 px-4 sm:px-6 pb-6 sm:pb-8 pt-4 bg-gradient-to-t from-midnight via-midnight/90 to-transparent pointer-events-none">
      <div className="max-w-[520px] mx-auto liquid-glass border-white/8 flex items-center justify-around py-3 px-2 shadow-[0_25px_60px_rgba(0,0,0,0.8)] pointer-events-auto relative">
        {navItems.map(({ path, icon: Icon, label }, idx) => {
          const isActive = location.pathname === path;
          
          if (idx === 2) {
             return (
               <React.Fragment key="center-fab">
                 <div className="w-10 sm:w-12 h-10 sm:h-12"></div>
                 <NavItem isActive={isActive} Icon={Icon} label={label} onClick={() => navigate(path)} />
               </React.Fragment>
             );
          }

          return (
            <NavItem key={path} isActive={isActive} Icon={Icon} label={label} onClick={() => navigate(path)} />
          );
        })}

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-cyan/5"></div>
      </div>
    </nav>
  );
}

function NavItem({ isActive, Icon, label, onClick }) {
    return (
        <button
          onClick={onClick}
          className={`flex flex-col items-center gap-1 py-1 transition-all duration-300 relative group ${
            isActive ? 'text-cyan scale-105' : 'text-white/20 hover:text-white/40'
          }`}
        >
          {isActive && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-cyan/20 blur-md rounded-full shadow-[0_0_15px_cyan] opacity-40" />
          )}
          <Icon size={20} strokeWidth={isActive ? 2.5 : 1.5} className="group-active:scale-90 transition-transform" />
          <span className="text-[7px] font-black tracking-[0.15em] uppercase">{label}</span>
          {isActive && (
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-cyan shadow-[0_0_10px_cyan] rounded-full" />
          )}
        </button>
    );
}
