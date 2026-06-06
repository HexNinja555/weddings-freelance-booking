import React from 'react';
import { Home, Calendar, Chat, User, Briefcase } from './icons';
import { useStore } from './store';

export type Tab = 'home' | 'dash' | 'messages' | 'profile';

const BottomNav = ({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) => {
  const { user, conversations } = useStore();
  const isPlanner = user?.role === 'planner';
  const accent = isPlanner ? 'text-emerald-600' : 'text-rose-500';
  const unread = conversations.reduce((s, c) => s + c.unread, 0);

  const items: { t: Tab; icon: React.ReactNode; label: string }[] = isPlanner
    ? [
        { t: 'dash', icon: <Briefcase className="h-6 w-6" />, label: 'Studio' },
        { t: 'home', icon: <Calendar className="h-6 w-6" />, label: 'Calendar' },
        { t: 'messages', icon: <Chat className="h-6 w-6" />, label: 'Chat' },
        { t: 'profile', icon: <User className="h-6 w-6" />, label: 'Profile' },
      ]
    : [
        { t: 'home', icon: <Home className="h-6 w-6" />, label: 'Discover' },
        { t: 'dash', icon: <Calendar className="h-6 w-6" />, label: 'Bookings' },
        { t: 'messages', icon: <Chat className="h-6 w-6" />, label: 'Chat' },
        { t: 'profile', icon: <User className="h-6 w-6" />, label: 'Profile' },
      ];

  return (
    <div className="absolute bottom-0 left-0 right-0 z-40 border-t border-gray-100 bg-white/95 px-2 pb-2 pt-2 backdrop-blur">
      <div className="flex items-center justify-around">
        {items.map((it) => (
          <button key={it.t} onClick={() => onChange(it.t)} className={`relative flex flex-1 flex-col items-center gap-0.5 py-1.5 transition ${active === it.t ? accent : 'text-gray-400'}`}>
            <span className="relative">
              {it.icon}
              {it.t === 'messages' && unread > 0 && <span className="absolute -right-2 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white">{unread}</span>}
            </span>
            <span className="text-[11px] font-semibold">{it.label}</span>
            {active === it.t && <span className={`absolute -top-2 h-1 w-8 rounded-full ${isPlanner ? 'bg-emerald-600' : 'bg-rose-500'}`} />}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BottomNav;
