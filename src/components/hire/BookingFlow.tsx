import React, { useState } from 'react';
import { Planner, Booking } from './data';
import { useStore } from './store';
import { Back, Check, Card, Clock } from './icons';

const DATES = ['Jun 14', 'Jun 21', 'Jun 28', 'Jul 5', 'Jul 12', 'Jul 19'];
const TIMES = ['10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM'];

const BookingFlow = ({ planner, initialPkg, onClose, onDone }: {
  planner: Planner; initialPkg: string; onClose: () => void; onDone: () => void;
}) => {
  const { addBooking, pushToast } = useStore();
  const [step, setStep] = useState(0); // 0 service 1 date 2 pay 3 success
  const [pkgId, setPkgId] = useState(initialPkg);
  const [date, setDate] = useState(DATES[2]);
  const [time, setTime] = useState(TIMES[2]);
  const [addons, setAddons] = useState<string[]>([]);
  const [processing, setProcessing] = useState(false);
  const pkg = planner.packages.find((p) => p.id === pkgId)!;

  const ADDONS = [
    { id: 'a1', name: 'Engagement shoot', price: 350 },
    { id: 'a2', name: 'Rehearsal dinner coord.', price: 500 },
    { id: 'a3', name: 'Premium florals', price: 800 },
  ];
  const addonTotal = ADDONS.filter((a) => addons.includes(a.id)).reduce((s, a) => s + a.price, 0);
  const subtotal = pkg.price + addonTotal;
  const fee = Math.round(subtotal * 0.05);
  const total = subtotal + fee;

  const pay = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      const b: Booking = {
        id: 'b' + Date.now(), plannerId: planner.id, plannerName: planner.name, plannerAvatar: planner.avatar,
        serviceName: pkg.name, date: `${date}, 2026`, time, amount: total, status: 'pending', paymentStatus: 'testPaid',
      };
      addBooking(b);
      setStep(3);
      pushToast('Payment successful!');
    }, 1800);
  };

  const titles = ['Choose service', 'Pick date & time', 'Payment', ''];

  return (
    <div className="flex h-full flex-col bg-white">
      {step < 3 && (
        <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-4">
          <button onClick={() => (step === 0 ? onClose() : setStep(step - 1))} className="grid h-9 w-9 place-items-center rounded-full bg-gray-100 active:scale-90"><Back className="h-5 w-5" /></button>
          <h2 className="font-bold text-gray-900">{titles[step]}</h2>
          <div className="ml-auto flex gap-1.5">
            {[0, 1, 2].map((i) => <span key={i} className={`h-1.5 rounded-full transition-all ${i <= step ? 'w-6 bg-rose-500' : 'w-2 bg-gray-200'}`} />)}
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-5">
        {step === 0 && (
          <div className="space-y-3">
            <div className="mb-4 flex items-center gap-3 rounded-2xl bg-rose-50 p-3">
              <img src={planner.avatar} className="h-12 w-12 rounded-xl object-cover" alt="" />
              <div><p className="font-bold text-gray-900">{planner.name}</p><p className="text-xs text-gray-500">{planner.category}</p></div>
            </div>
            {planner.packages.map((pk) => (
              <button key={pk.id} onClick={() => setPkgId(pk.id)} className={`w-full rounded-2xl border-2 p-4 text-left transition ${pkgId === pk.id ? 'border-rose-500 bg-rose-50' : 'border-gray-100'}`}>
                <div className="flex items-center justify-between"><h3 className="font-bold text-gray-900">{pk.name}</h3><span className="font-extrabold text-gray-900">${pk.price.toLocaleString()}</span></div>
                <p className="mt-1 text-sm text-gray-500">{pk.desc}</p>
              </button>
            ))}
            <p className="pt-3 text-sm font-bold text-gray-900">Add-ons</p>
            {ADDONS.map((a) => {
              const on = addons.includes(a.id);
              return (
                <button key={a.id} onClick={() => setAddons((x) => on ? x.filter((y) => y !== a.id) : [...x, a.id])} className="flex w-full items-center justify-between rounded-2xl border border-gray-100 p-3.5">
                  <span className="text-sm font-medium text-gray-700">{a.name}</span>
                  <span className="flex items-center gap-3"><span className="text-sm font-bold text-gray-900">+${a.price}</span>
                    <span className={`grid h-6 w-6 place-items-center rounded-lg border-2 ${on ? 'border-rose-500 bg-rose-500 text-white' : 'border-gray-300'}`}>{on && <Check className="h-3.5 w-3.5" />}</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {step === 1 && (
          <div>
            <p className="mb-2 text-sm font-bold text-gray-900">Available dates</p>
            <div className="grid grid-cols-3 gap-2">
              {DATES.map((d) => <button key={d} onClick={() => setDate(d)} className={`rounded-2xl py-3 text-sm font-semibold transition ${date === d ? 'bg-rose-500 text-white' : 'bg-gray-50 text-gray-700 ring-1 ring-gray-100'}`}>{d}</button>)}
            </div>
            <p className="mb-2 mt-5 text-sm font-bold text-gray-900">Available times</p>
            <div className="grid grid-cols-3 gap-2">
              {TIMES.map((t) => <button key={t} onClick={() => setTime(t)} className={`flex items-center justify-center gap-1 rounded-2xl py-3 text-sm font-semibold transition ${time === t ? 'bg-rose-500 text-white' : 'bg-gray-50 text-gray-700 ring-1 ring-gray-100'}`}><Clock className="h-3.5 w-3.5" />{t}</button>)}
            </div>
            <div className="mt-6 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-700"><span className="font-bold">Available!</span> {planner.name.split(' ')[0]} is free on {date} at {time}.</div>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="rounded-2xl bg-gray-50 p-4">
              <p className="font-bold text-gray-900">{pkg.name}</p>
              <p className="text-sm text-gray-500">{date}, 2026 · {time}</p>
              <div className="mt-3 space-y-1.5 border-t border-gray-200 pt-3 text-sm">
                <Row l={pkg.name} r={`$${pkg.price.toLocaleString()}`} />
                {ADDONS.filter((a) => addons.includes(a.id)).map((a) => <Row key={a.id} l={a.name} r={`$${a.price}`} />)}
                <Row l="Service fee" r={`$${fee}`} />
                <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-extrabold text-gray-900"><span>Total</span><span>${total.toLocaleString()}</span></div>
              </div>
            </div>
            <p className="mb-2 mt-5 text-sm font-bold text-gray-900">Payment method</p>
            <div className="flex items-center gap-3 rounded-2xl border-2 border-rose-500 bg-rose-50 p-4">
              <Card className="h-6 w-6 text-rose-500" />
              <div className="flex-1"><p className="font-semibold text-gray-900">•••• 4242</p><p className="text-xs text-gray-500">Stripe test card</p></div>
              <span className="grid h-6 w-6 place-items-center rounded-full bg-rose-500 text-white"><Check className="h-4 w-4" /></span>
            </div>
            <p className="mt-3 text-center text-xs text-gray-400">Secured by Stripe (test mode). No real charge.</p>
          </div>
        )}

        {step === 3 && (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="grid h-24 w-24 place-items-center rounded-full bg-emerald-100 text-emerald-600 animate-[pop_.5s_ease]"><Check className="h-12 w-12" /></div>
            <h2 className="mt-6 text-2xl font-extrabold text-gray-900">Booking Confirmed!</h2>
            <p className="mt-2 text-gray-500">Your {pkg.name} with {planner.name} is booked for {date}, {time}.</p>
            <div className="mt-5 w-full rounded-2xl bg-gray-50 p-4 text-left text-sm">
              <Row l="Booking ID" r={'#HN' + Math.floor(Math.random() * 9000 + 1000)} />
              <Row l="Amount paid" r={`$${total.toLocaleString()}`} />
              <Row l="Status" r="Awaiting confirmation" />
            </div>
            <button onClick={onDone} className="mt-6 w-full rounded-2xl bg-rose-500 py-4 font-bold text-white active:scale-95">View My Bookings</button>
          </div>
        )}
      </div>

      {step < 3 && (
        <div className="border-t border-gray-100 p-4 pb-5">
          {step === 2 ? (
            <button disabled={processing} onClick={pay} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-rose-500 py-4 font-bold text-white transition active:scale-95 disabled:opacity-70">
              {processing ? <><span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />Processing…</> : `Pay $${total.toLocaleString()}`}
            </button>
          ) : (
            <button onClick={() => setStep(step + 1)} className="w-full rounded-2xl bg-rose-500 py-4 font-bold text-white active:scale-95">Continue</button>
          )}
        </div>
      )}
    </div>
  );
};

const Row = ({ l, r }: { l: string; r: string }) => (
  <div className="flex justify-between text-gray-600"><span>{l}</span><span className="font-semibold text-gray-900">{r}</span></div>
);

export default BookingFlow;
