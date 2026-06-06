import React, { useState } from 'react';
import { Planner, REVIEWS } from './data';
import { useStore } from './store';
import { Star, Heart, MapPin, Verified, Clock, Back, Check, Chat } from './icons';

const PlannerProfile = ({ planner, onBack, onBook, onMessage }: {
  planner: Planner; onBack: () => void; onBook: (pkgId: string) => void; onMessage: () => void;
}) => {
  const { favorites, toggleFavorite } = useStore();
  const fav = favorites.includes(planner.id);
  const [tab, setTab] = useState<'packages' | 'about' | 'reviews'>('packages');
  const reviews = REVIEWS.filter((r) => r.plannerId === planner.id).length ? REVIEWS : REVIEWS;

  return (
    <div className="pb-28">
      <div className="relative h-56">
        <img src={planner.cover} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <button onClick={onBack} className="absolute left-4 top-5 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-gray-800 backdrop-blur active:scale-90"><Back className="h-5 w-5" /></button>
        <button onClick={() => toggleFavorite(planner.id)} className={`absolute right-4 top-5 grid h-10 w-10 place-items-center rounded-full backdrop-blur active:scale-90 ${fav ? 'bg-rose-500 text-white' : 'bg-white/90 text-gray-800'}`}><Heart className="h-5 w-5" filled={fav} /></button>
      </div>

      <div className="-mt-10 rounded-t-3xl bg-white px-5 pt-5">
        <div className="flex items-start gap-3">
          <img src={planner.avatar} alt="" className="-mt-14 h-20 w-20 rounded-2xl border-4 border-white object-cover shadow-lg" />
          <div className="flex-1 pt-1">
            <div className="flex items-center gap-1.5">
              <h1 className="text-xl font-extrabold text-gray-900">{planner.name}</h1>
              {planner.verified && <Verified className="h-5 w-5 text-rose-500" />}
            </div>
            <p className="text-sm text-gray-500">{planner.category}</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-rose-50 p-3 text-center">
          <div><p className="flex items-center justify-center gap-1 font-extrabold text-amber-500"><Star className="h-4 w-4" filled />{planner.rating}</p><p className="text-[11px] text-gray-500">{planner.reviews} reviews</p></div>
          <div className="border-x border-rose-100"><p className="flex items-center justify-center gap-1 font-extrabold text-gray-900"><MapPin className="h-4 w-4 text-rose-500" /></p><p className="text-[11px] text-gray-500">{planner.location.split(',')[0]}</p></div>
          <div><p className="flex items-center justify-center gap-1 font-extrabold text-gray-900"><Clock className="h-4 w-4 text-emerald-500" /></p><p className="text-[11px] text-gray-500">{planner.responseTime}</p></div>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {planner.gallery.map((g, i) => <img key={i} src={g} alt="" className="h-24 w-32 shrink-0 rounded-2xl object-cover" />)}
        </div>

        <div className="mt-5 flex gap-6 border-b border-gray-100">
          {(['packages', 'about', 'reviews'] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`relative pb-3 text-sm font-bold capitalize transition ${tab === t ? 'text-gray-900' : 'text-gray-400'}`}>
              {t}{tab === t && <span className="absolute -bottom-px left-0 h-0.5 w-full rounded bg-rose-500" />}
            </button>
          ))}
        </div>

        <div className="mt-4">
          {tab === 'packages' && (
            <div className="space-y-3">
              {planner.packages.map((pk) => (
                <div key={pk.id} className={`rounded-2xl border-2 p-4 ${pk.popular ? 'border-rose-300 bg-rose-50/50' : 'border-gray-100'}`}>
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-gray-900">{pk.name}</h3>
                    {pk.popular && <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold text-white">POPULAR</span>}
                  </div>
                  <p className="mt-1 text-sm text-gray-500">{pk.desc}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-lg font-extrabold text-gray-900">${pk.price.toLocaleString()}</span>
                    <button onClick={() => onBook(pk.id)} className="rounded-xl bg-rose-500 px-5 py-2 text-sm font-bold text-white transition active:scale-95">Book</button>
                  </div>
                </div>
              ))}
            </div>
          )}
          {tab === 'about' && (
            <div>
              <p className="text-sm leading-relaxed text-gray-600">{planner.bio}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {planner.specialties.map((s) => <span key={s} className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600">{s}</span>)}
              </div>
            </div>
          )}
          {tab === 'reviews' && (
            <div className="space-y-3">
              {reviews.map((r) => (
                <div key={r.id} className="rounded-2xl bg-gray-50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">{r.author}</span>
                    <span className="flex items-center gap-0.5 text-amber-500">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-3.5 w-3.5" filled />)}</span>
                  </div>
                  <p className="mt-2 text-sm text-gray-600">{r.comment}</p>
                  <p className="mt-1 text-xs text-gray-400">{r.date}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-md -translate-x-1/2 border-t border-gray-100 bg-white p-4 pb-5">
        <div className="flex gap-3">
          <button onClick={onMessage} className="grid h-12 w-14 place-items-center rounded-2xl bg-gray-100 text-gray-700 active:scale-95"><Chat className="h-5 w-5" /></button>
          <button onClick={() => onBook(planner.packages.find((p) => p.popular)?.id || planner.packages[0].id)} className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-rose-500 font-bold text-white shadow-lg transition active:scale-95">
            <Check className="h-5 w-5" />Book Now · from ${planner.startingPrice}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlannerProfile;
