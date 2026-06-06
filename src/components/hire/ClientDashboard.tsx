import React, { useState } from 'react';
import { useStore } from './store';
import { PLANNERS, Planner } from './data';
import PlannerCard from './PlannerCard';
import { Star, Check, Calendar, Clock, X } from './icons';

const statusStyle: Record<string, string> = {
  confirmed: 'bg-emerald-100 text-emerald-700',
  pending: 'bg-amber-100 text-amber-700',
  completed: 'bg-blue-100 text-blue-700',
  cancelled: 'bg-gray-100 text-gray-500',
};

const ClientDashboard = ({ onOpen }: { onOpen: (p: Planner) => void }) => {
  const { bookings, favorites, updateBooking, pushToast } = useStore();
  const [tab, setTab] = useState<'bookings' | 'favorites'>('bookings');
  const [review, setReview] = useState<string | null>(null);
  const [stars, setStars] = useState(5);
  const favPlanners = PLANNERS.filter((p) => favorites.includes(p.id));
  const spent = bookings.filter((b) => b.paymentStatus === 'testPaid').reduce((s, b) => s + b.amount, 0);

  return (
    <div className="pb-4">
      <div className="bg-gradient-to-br from-rose-500 to-pink-500 px-5 pb-6 pt-7 text-white">
        <h1 className="text-2xl font-extrabold">My Dashboard</h1>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <Stat label="Bookings" value={bookings.length} />
          <Stat label="Favorites" value={favorites.length} />
          <Stat label="Spent" value={`$${(spent / 1000).toFixed(1)}k`} />
        </div>
      </div>

      <div className="flex gap-6 border-b border-gray-100 px-5">
        {(['bookings', 'favorites'] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`relative py-3 text-sm font-bold capitalize ${tab === t ? 'text-gray-900' : 'text-gray-400'}`}>
            {t}{tab === t && <span className="absolute -bottom-px left-0 h-0.5 w-full rounded bg-rose-500" />}
          </button>
        ))}
      </div>

      <div className="p-5">
        {tab === 'bookings' && (
          <div className="space-y-3">
            {bookings.map((b) => (
              <div key={b.id} className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-gray-100">
                <div className="flex items-center gap-3">
                  <img src={b.plannerAvatar} alt="" className="h-12 w-12 rounded-2xl object-cover" />
                  <div className="flex-1">
                    <p className="font-bold text-gray-900">{b.serviceName}</p>
                    <p className="text-xs text-gray-500">with {b.plannerName}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold capitalize ${statusStyle[b.status]}`}>{b.status}</span>
                </div>
                <div className="mt-3 flex items-center gap-4 rounded-2xl bg-gray-50 px-3 py-2 text-xs text-gray-600">
                  <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5 text-rose-500" />{b.date}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-rose-500" />{b.time}</span>
                  <span className="ml-auto font-bold text-gray-900">${b.amount.toLocaleString()}</span>
                </div>
                <div className="mt-3 flex gap-2">
                  {b.status === 'completed' ? (
                    <button onClick={() => { setReview(b.id); setStars(5); }} className="flex-1 rounded-xl bg-amber-100 py-2.5 text-sm font-bold text-amber-700 active:scale-95">Leave Review</button>
                  ) : b.status !== 'cancelled' ? (
                    <>
                      <button onClick={() => { updateBooking(b.id, { status: 'completed' }); pushToast('Marked as completed'); }} className="flex-1 rounded-xl bg-emerald-100 py-2.5 text-sm font-bold text-emerald-700 active:scale-95">Mark Complete</button>
                      <button onClick={() => { updateBooking(b.id, { status: 'cancelled' }); pushToast('Booking cancelled'); }} className="rounded-xl bg-gray-100 px-4 py-2.5 text-sm font-bold text-gray-600 active:scale-95">Cancel</button>
                    </>
                  ) : (
                    <span className="flex-1 rounded-xl bg-gray-50 py-2.5 text-center text-sm font-semibold text-gray-400">Cancelled</span>
                  )}
                </div>
              </div>
            ))}
            {bookings.length === 0 && <p className="py-12 text-center text-gray-400">No bookings yet.</p>}
          </div>
        )}
        {tab === 'favorites' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {favPlanners.map((p) => <PlannerCard key={p.id} planner={p} onOpen={() => onOpen(p)} />)}
            {favPlanners.length === 0 && <p className="col-span-2 py-12 text-center text-gray-400">No favorites yet.</p>}
          </div>
        )}
      </div>

      {review && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={() => setReview(null)}>
          <div className="w-full max-w-md rounded-t-3xl bg-white p-6 animate-[slideUp_.3s_ease]" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between"><h3 className="text-lg font-extrabold text-gray-900">Leave a Review</h3><button onClick={() => setReview(null)}><X className="h-5 w-5 text-gray-400" /></button></div>
            <div className="flex justify-center gap-2 py-3">
              {[1, 2, 3, 4, 5].map((s) => <button key={s} onClick={() => setStars(s)}><Star className={`h-9 w-9 ${s <= stars ? 'text-amber-400' : 'text-gray-200'}`} filled={s <= stars} /></button>)}
            </div>
            <textarea placeholder="Share your experience…" className="mt-2 h-24 w-full resize-none rounded-2xl bg-gray-50 p-4 text-sm outline-none" />
            <button onClick={() => { setReview(null); pushToast('Review submitted! Thank you'); }} className="mt-4 w-full rounded-2xl bg-rose-500 py-3.5 font-bold text-white active:scale-95">Submit Review</button>
          </div>
        </div>
      )}
    </div>
  );
};

const Stat = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="rounded-2xl bg-white/15 p-3 text-center backdrop-blur">
    <p className="text-xl font-extrabold">{value}</p><p className="text-[11px] text-white/80">{label}</p>
  </div>
);

export default ClientDashboard;
