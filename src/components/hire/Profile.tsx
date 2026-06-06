import React from 'react';
import { useStore } from './store';
import { User, Heart, Calendar, Card, Wallet, Briefcase, Star, Verified } from './icons';

const Profile = () => {
  const { user, logout, bookings, favorites } = useStore();
  const isPlanner = user?.role === 'planner';
  const accent = isPlanner ? 'emerald' : 'rose';

  const items = isPlanner
    ? [
        { icon: <Briefcase className="h-5 w-5" />, label: 'Manage Services & Pricing' },
        { icon: <Calendar className="h-5 w-5" />, label: 'Availability Calendar' },
        { icon: <Wallet className="h-5 w-5" />, label: 'Payout Settings' },
        { icon: <Star className="h-5 w-5" />, label: 'Reviews & Ratings' },
      ]
    : [
        { icon: <Calendar className="h-5 w-5" />, label: 'My Bookings' },
        { icon: <Heart className="h-5 w-5" />, label: 'Saved Planners' },
        { icon: <Card className="h-5 w-5" />, label: 'Payment Methods' },
        { icon: <User className="h-5 w-5" />, label: 'Personal Information' },
      ];

  return (
    <div className="pb-6">
      <div className={`bg-gradient-to-br px-5 pb-8 pt-8 text-white ${isPlanner ? 'from-emerald-600 to-teal-600' : 'from-rose-500 to-pink-500'}`}>
        <div className="flex items-center gap-4">
          <div className="grid h-20 w-20 place-items-center rounded-3xl bg-white/20 text-3xl font-extrabold backdrop-blur">{user?.name?.[0]}</div>
          <div>
            <div className="flex items-center gap-1.5"><h1 className="text-xl font-extrabold">{user?.name}</h1><Verified className="h-5 w-5 text-white" /></div>
            <p className="text-sm text-white/80">{user?.email}</p>
            <span className="mt-1 inline-block rounded-full bg-white/20 px-3 py-0.5 text-xs font-bold capitalize">{user?.role}</span>
          </div>
        </div>
        {!isPlanner && (
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/15 p-3 text-center backdrop-blur"><p className="text-xl font-extrabold">{bookings.length}</p><p className="text-[11px] text-white/80">Bookings</p></div>
            <div className="rounded-2xl bg-white/15 p-3 text-center backdrop-blur"><p className="text-xl font-extrabold">{favorites.length}</p><p className="text-[11px] text-white/80">Favorites</p></div>
          </div>
        )}
      </div>

      <div className="mt-4 px-5">
        <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100">
          {items.map((it, i) => (
            <button key={i} className="flex w-full items-center gap-3 border-b border-gray-50 px-4 py-4 text-left transition last:border-0 active:bg-gray-50">
              <span className={`grid h-10 w-10 place-items-center rounded-xl ${accent === 'emerald' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-500'}`}>{it.icon}</span>
              <span className="flex-1 font-semibold text-gray-800">{it.label}</span>
              <svg className="h-5 w-5 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          ))}
        </div>
        <button onClick={logout} className="mt-5 w-full rounded-2xl bg-gray-100 py-4 font-bold text-gray-700 active:scale-95">Log Out</button>
        <p className="mt-4 text-center text-xs text-gray-400">Hire Now v1.0 · Made with love</p>
      </div>
    </div>
  );
};

export default Profile;
