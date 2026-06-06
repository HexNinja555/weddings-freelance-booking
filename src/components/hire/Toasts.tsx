import React from 'react';
import { useStore } from './store';
import { Check } from './icons';

const Toasts = () => {
  const { toasts } = useStore();
  return (
    <div className="pointer-events-none absolute left-1/2 top-4 z-[60] flex w-full max-w-md -translate-x-1/2 flex-col items-center gap-2 px-4">
      {toasts.map((t) => (
        <div key={t.id} className="flex items-center gap-2 rounded-full bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white shadow-lg animate-[slideDown_.3s_ease]">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-500"><Check className="h-3 w-3" /></span>
          {t.text}
        </div>
      ))}
    </div>
  );
};

export default Toasts;
