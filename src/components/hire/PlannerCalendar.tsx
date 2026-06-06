import React, { useState } from 'react';
import { useStore } from './store';

const PlannerCalendar = () => {
  const { plannerRequests, pushToast } = useStore();
  const [blocked, setBlocked] = useState<number[]>([7, 8, 22]);
  const booked = [14, 19];
  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  const toggle = (d: number) => {
    if (booked.includes(d)) return;
    setBlocked((b) => b.includes(d) ? b.filter((x) => x !== d) : [...b, d]);
    pushToast('Availability updated');
  };

  return (
    <div className="pb-4">
      <div className="bg-gradient-to-br from-emerald-600 to-teal-600 px-5 pb-6 pt-7 text-white">
        <h1 className="text-2xl font-extrabold">Availability</h1>
        <p className="text-sm text-white/80">Tap a day to block or open it</p>
      </div>
      <div className="p-5">
        <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
          <h2 className="mb-4 text-center font-bold text-gray-900">June 2026</h2>
          <div className="mb-2 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-gray-400">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={i}>{d}</span>)}
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            <span /> {/* offset */}
            {days.map((d) => {
              const isBooked = booked.includes(d);
              const isBlocked = blocked.includes(d);
              return (
                <button key={d} onClick={() => toggle(d)}
                  className={`aspect-square rounded-xl text-sm font-semibold transition active:scale-90 ${isBooked ? 'bg-emerald-600 text-white' : isBlocked ? 'bg-gray-200 text-gray-400 line-through' : 'bg-emerald-50 text-emerald-700'}`}>
                  {d}
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex justify-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-emerald-50 ring-1 ring-emerald-200" />Open</span>
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-emerald-600" />Booked</span>
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-gray-200" />Blocked</span>
          </div>
        </div>

        <h2 className="mb-3 mt-6 text-base font-bold text-gray-900">Upcoming Events</h2>
        <div className="space-y-3">
          {plannerRequests.filter((r) => r.status === 'confirmed').map((r) => (
            <div key={r.id} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-100">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-700">
                <span className="text-lg font-extrabold">{r.date.split(' ')[1].replace(',', '')}</span>
              </div>
              <div className="flex-1"><p className="font-bold text-gray-900">{r.serviceName}</p><p className="text-xs text-gray-500">{r.date} · {r.time}</p></div>
              <span className="font-bold text-emerald-600">${r.amount.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlannerCalendar;
