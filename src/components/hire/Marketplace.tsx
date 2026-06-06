import React, { useState, useMemo } from 'react';
import { PLANNERS, CATEGORIES, Planner } from './data';
import PlannerCard from './PlannerCard';
import { Search, MapPin } from './icons';
import { useStore } from './store';

const Marketplace = ({ onOpen }: { onOpen: (p: Planner) => void }) => {
  const { user } = useStore();
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<'rating' | 'price'>('rating');

  const list = useMemo(() => {
    let r = PLANNERS.filter((p) => (cat === 'All' || p.category === cat) && p.name.toLowerCase().includes(q.toLowerCase()));
    r = [...r].sort((a, b) => sort === 'rating' ? b.rating - a.rating : a.startingPrice - b.startingPrice);
    return r;
  }, [cat, q, sort]);

  return (
    <div className="pb-4">
      <div className="sticky top-0 z-20 bg-gradient-to-b from-rose-50 to-rose-50/95 px-4 pb-3 pt-5 backdrop-blur">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-rose-400">Hi {user?.name?.split(' ')[0]} 👋</p>
            <h1 className="flex items-center gap-1 text-xl font-extrabold text-gray-900"><MapPin className="h-4 w-4 text-rose-500" />New York, NY</h1>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-gray-100">
          <Search className="h-5 w-5 text-gray-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search planners by name…" className="flex-1 bg-transparent text-sm outline-none" />
        </div>
        <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? 'bg-rose-500 text-white shadow' : 'bg-white text-gray-600 ring-1 ring-gray-100'}`}>{c}</button>
          ))}
        </div>
      </div>

      <div className="px-4">
        <div className="relative mt-4 overflow-hidden rounded-3xl bg-gradient-to-r from-rose-500 to-pink-500 p-5 text-white shadow-lg">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/70">Featured</p>
          <h2 className="mt-1 text-lg font-extrabold">Save 15% on Full Planning</h2>
          <p className="text-sm text-white/80">Book a top-rated planner this month.</p>
          <span className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/10" />
        </div>

        <div className="mt-5 flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-900">{list.length} planners available</h2>
          <select value={sort} onChange={(e) => setSort(e.target.value as any)} className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-gray-600 ring-1 ring-gray-200 outline-none">
            <option value="rating">Top rated</option>
            <option value="price">Lowest price</option>
          </select>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {list.map((p) => <PlannerCard key={p.id} planner={p} onOpen={() => onOpen(p)} />)}
        </div>
        {list.length === 0 && <p className="py-12 text-center text-gray-400">No planners match your search.</p>}
      </div>
    </div>
  );
};

export default Marketplace;
