import React, { useState, useEffect } from 'react';
import { StoreProvider, useStore } from './hire/store';
import { Planner } from './hire/data';
import AuthScreen from './hire/AuthScreen';
import Marketplace from './hire/Marketplace';
import PlannerProfile from './hire/PlannerProfile';
import BookingFlow from './hire/BookingFlow';
import ClientDashboard from './hire/ClientDashboard';
import PlannerDashboard from './hire/PlannerDashboard';
import PlannerCalendar from './hire/PlannerCalendar';
import Profile from './hire/Profile';
import { ConversationList, ChatView } from './hire/Messaging';
import BottomNav, { Tab } from './hire/BottomNav';
import Toasts from './hire/Toasts';

const HireApp: React.FC = () => {
  const { user, authLoading, conversations } = useStore();
  const [tab, setTab] = useState<Tab>('home');
  const [selected, setSelected] = useState<Planner | null>(null);
  const [booking, setBooking] = useState<{ planner: Planner; pkg: string } | null>(null);
  const [chatId, setChatId] = useState<string | null>(null);

  useEffect(() => {
    if (user) setTab(user.role === 'planner' ? 'dash' : 'home');
  }, [user]);

  const openPlanner = (p: Planner) => setSelected(p);
  const startBooking = (p: Planner, pkg: string) => setBooking({ planner: p, pkg });

  let content: React.ReactNode = null;

  if (authLoading) {
    content = (
      <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-rose-500 to-pink-500 text-white">
        <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white/20 backdrop-blur">
          <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
        </div>
        <p className="mt-5 text-lg font-bold">Hire Now</p>
        <span className="mt-4 h-6 w-6 animate-spin rounded-full border-2 border-white/40 border-t-white" />
      </div>
    );
  } else if (!user) {
    content = <AuthScreen />;
  } else if (booking) {
    content = (
      <BookingFlow
        planner={booking.planner}
        initialPkg={booking.pkg}
        onClose={() => setBooking(null)}
        onDone={() => { setBooking(null); setSelected(null); setTab('dash'); }}
      />
    );
  } else if (selected) {
    content = (
      <PlannerProfile
        planner={selected}
        onBack={() => setSelected(null)}
        onBook={(pkg) => startBooking(selected, pkg)}
        onMessage={() => { const c = conversations[0]; setSelected(null); setTab('messages'); setChatId(c?.id || null); }}
      />
    );
  } else if (chatId) {
    content = <ChatView convId={chatId} onBack={() => setChatId(null)} />;
  } else {
    const isPlanner = user.role === 'planner';
    if (tab === 'home') content = isPlanner ? <PlannerCalendar /> : <Marketplace onOpen={openPlanner} />;
    else if (tab === 'dash') content = isPlanner ? <PlannerDashboard /> : <ClientDashboard onOpen={openPlanner} />;
    else if (tab === 'messages') content = <ConversationList onOpen={setChatId} />;
    else if (tab === 'profile') content = <Profile />;
  }

  const showNav = user && !selected && !booking && !chatId;
  const isPlanner = user?.role === 'planner';
  const bg = isPlanner ? 'bg-emerald-50/40' : 'bg-rose-50/40';

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 md:p-6">
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform: translateY(12px);} to {opacity:1; transform:none;} }
        @keyframes slideUp { from { transform: translateY(100%);} to {transform:none;} }
        @keyframes slideDown { from { opacity:0; transform: translateY(-12px);} to {opacity:1; transform:none;} }
        @keyframes pop { 0%{transform:scale(0);} 60%{transform:scale(1.15);} 100%{transform:scale(1);} }
      `}</style>
      <div className="relative flex h-screen w-full max-w-md flex-col overflow-hidden bg-white shadow-2xl md:h-[860px] md:rounded-[2.5rem] md:ring-8 md:ring-gray-900">
        <Toasts />
        <div className={`relative flex-1 overflow-y-auto ${user ? bg : ''} [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${showNav ? 'pb-20' : ''}`}>
          {content}
        </div>
        {showNav && <BottomNav active={tab} onChange={(t) => { setTab(t); setChatId(null); }} />}
      </div>
    </div>
  );
};

const AppLayout: React.FC = () => {
  return (
    <StoreProvider>
      <HireApp />
    </StoreProvider>
  );
};

export default AppLayout;
