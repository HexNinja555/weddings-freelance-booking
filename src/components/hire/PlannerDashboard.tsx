import React, { useState } from 'react';
import { useStore } from './store';
import { Check, X, Calendar, Clock, Wallet, Star } from './icons';

const PlannerDashboard = () => {
  const { plannerRequests, updateRequest, pushToast } = useStore();
  const confirmed = plannerRequests.filter((r) => r.status === 'confirmed').length;
  const earnings = plannerRequests.filter((r) => r.status === 'confirmed').reduce((s, r) => s + r.amount, 0);
  const chart = [40, 65, 50, 80, 60, 95, 75];
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <div className="pb-4">
      <div className="bg-gradient-to-br from-emerald-600 to-teal-600 px-5 pb-6 pt-7 text-white">
        <h1 className="text-2xl font-extrabold">Planner Studio</h1>
        <p className="text-sm text-white/80">Manage your business at a glance</p>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <Stat label="Requests" value={plannerRequests.filter((r) => r.status === 'pending').length} />
          <Stat label="Confirmed" value={confirmed} />
          <Stat label="Earnings" value={`$${(earnings / 1000).toFixed(1)}k`} />
        </div>
      </div>

      <div className="p-5">
        <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2"><Wallet className="h-5 w-5 text-emerald-600" /><h2 className="font-bold text-gray-900">Weekly Earnings</h2></div>
            <span className="text-sm font-extrabold text-emerald-600">+18%</span>
          </div>
          <div className="flex h-32 items-end justify-between gap-2">
            {chart.map((h, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                <div className="flex w-full items-end" style={{ height: '100%' }}>
                  <div className="w-full rounded-t-lg bg-gradient-to-t from-emerald-500 to-teal-400 transition-all" style={{ height: `${h}%` }} />
                </div>
                <span className="text-[11px] text-gray-400">{days[i]}</span>
              </div>
            ))}
          </div>
        </div>

        <h2 className="mb-3 mt-6 text-base font-bold text-gray-900">Booking Requests</h2>
        <div className="space-y-3">
          {plannerRequests.map((r) => (
            <div key={r.id} className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-rose-100 text-lg font-extrabold text-rose-500">{['EM', 'JK', 'PS', 'CR'][parseInt(r.id.slice(-1)) % 4]}</span>
                  <div><p className="font-bold text-gray-900">{r.serviceName}</p><p className="text-xs text-gray-500">New client request</p></div>
                </div>
                <span className="font-extrabold text-gray-900">${r.amount.toLocaleString()}</span>
              </div>
              <div className="mt-3 flex items-center gap-4 rounded-2xl bg-gray-50 px-3 py-2 text-xs text-gray-600">
                <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5 text-emerald-600" />{r.date}</span>
                <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-emerald-600" />{r.time}</span>
              </div>
              {r.status === 'pending' ? (
                <div className="mt-3 flex gap-2">
                  <button onClick={() => { updateRequest(r.id, 'confirmed'); pushToast('Booking accepted!'); }} className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-sm font-bold text-white active:scale-95"><Check className="h-4 w-4" />Accept</button>
                  <button onClick={() => { updateRequest(r.id, 'cancelled'); pushToast('Booking declined'); }} className="flex items-center justify-center gap-1.5 rounded-xl bg-gray-100 px-4 py-2.5 text-sm font-bold text-gray-600 active:scale-95"><X className="h-4 w-4" />Decline</button>
                </div>
              ) : (
                <div className={`mt-3 rounded-xl py-2.5 text-center text-sm font-bold ${r.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-50 text-gray-400'}`}>{r.status === 'confirmed' ? '✓ Accepted' : 'Declined'}</div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
          <div className="flex items-center gap-2"><Star className="h-5 w-5 text-amber-400" filled /><h2 className="font-bold text-gray-900">Your Rating</h2></div>
          <div className="mt-2 flex items-end gap-2"><span className="text-3xl font-extrabold text-gray-900">4.9</span><span className="mb-1 text-sm text-gray-400">from 142 reviews</span></div>
        </div>
      </div>
    </div>
  );
};

const Stat = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="rounded-2xl bg-white/15 p-3 text-center backdrop-blur">
    <p className="text-xl font-extrabold">{value}</p><p className="text-[11px] text-white/80">{label}</p>
  </div>
);

export default PlannerDashboard;
