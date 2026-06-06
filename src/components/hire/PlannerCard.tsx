import React from 'react';
import { Planner } from './data';
import { useStore } from './store';
import { Star, Heart, MapPin, Verified, Clock } from './icons';

const PlannerCard = ({ planner, onOpen }: { planner: Planner; onOpen: () => void }) => {
  const { favorites, toggleFavorite } = useStore();
  const fav = favorites.includes(planner.id);
  return (
    <button onClick={onOpen} className="group w-full overflow-hidden rounded-3xl bg-white text-left shadow-sm ring-1 ring-gray-100 transition active:scale-[.98]">
      <div className="relative h-40 overflow-hidden">
        <img src={planner.cover} alt={planner.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <button onClick={(e) => { e.stopPropagation(); toggleFavorite(planner.id); }}
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition active:scale-90 ${fav ? 'bg-rose-500 text-white' : 'bg-white/80 text-gray-700'}`}>
          <Heart className="h-5 w-5" filled={fav} />
        </button>
        {planner.instantBook && (
          <span className="absolute left-3 top-3 rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-bold text-amber-950">Instant Book</span>
        )}
      </div>
      <div className="flex items-start gap-3 p-3.5">
        <img src={planner.avatar} alt="" className="-mt-9 h-14 w-14 rounded-2xl border-4 border-white object-cover shadow" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <h3 className="truncate font-bold text-gray-900">{planner.name}</h3>
            {planner.verified && <Verified className="h-4 w-4 shrink-0 text-rose-500" />}
          </div>
          <p className="truncate text-xs text-gray-500">{planner.category}</p>
          <div className="mt-1.5 flex items-center gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1 font-semibold text-amber-500"><Star className="h-3.5 w-3.5" filled />{planner.rating}<span className="text-gray-400">({planner.reviews})</span></span>
            <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{planner.location.split(',')[0]}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-gray-100 px-3.5 py-2.5">
        <span className="flex items-center gap-1 text-xs text-gray-400"><Clock className="h-3.5 w-3.5" />{planner.responseTime}</span>
        <span className="text-sm"><span className="text-gray-400">from </span><span className="font-extrabold text-gray-900">${planner.startingPrice}</span></span>
      </div>
    </button>
  );
};

export default PlannerCard;
