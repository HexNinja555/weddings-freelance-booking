import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Booking, Conversation, Message, INITIAL_BOOKINGS, PLANNER_REQUESTS, Role, PLANNERS } from './data';
import { supabase } from '@/lib/supabase';

interface User { id: string; name: string; email: string; role: Role; }

interface Toast { id: number; text: string; }

interface AuthResult { error?: string; needsConfirm?: boolean; }

interface Store {
  user: User | null;
  authLoading: boolean;
  signUp: (email: string, pw: string, name: string, role: Role) => Promise<AuthResult>;
  signIn: (email: string, pw: string) => Promise<AuthResult>;
  signInWithGoogle: () => Promise<AuthResult>;
  resetPassword: (email: string) => Promise<AuthResult>;
  logout: () => Promise<void>;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  bookings: Booking[];
  addBooking: (b: Booking) => void;
  updateBooking: (id: string, patch: Partial<Booking>) => void;
  plannerRequests: Booking[];
  updateRequest: (id: string, status: Booking['status']) => void;
  conversations: Conversation[];
  messages: Record<string, Message[]>;
  sendMessage: (convId: string, content: string) => void;
  markRead: (convId: string) => void;
  toasts: Toast[];
  pushToast: (text: string) => void;
}

const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useStore must be inside provider');
  return c;
};

const seedConvos: Conversation[] = [
  { id: 'c1', plannerId: 'pl2', name: 'Marcus Lane', avatar: PLANNERS[1].avatar, lastMessage: 'Looking forward to your big day!', time: '10:24 AM', unread: 2 },
  { id: 'c2', plannerId: 'pl3', name: 'Sophia Bennett', avatar: PLANNERS[2].avatar, lastMessage: 'I can send over the floral mockups.', time: 'Yesterday', unread: 0 },
];
const seedMessages: Record<string, Message[]> = {
  c1: [
    { id: 'm1', conversationId: 'c1', senderId: 'pl2', content: 'Hi! Thanks for booking full planning.', time: '10:20 AM', read: true },
    { id: 'm2', conversationId: 'c1', senderId: 'me', content: 'So excited to work together!', time: '10:22 AM', read: true },
    { id: 'm3', conversationId: 'c1', senderId: 'pl2', content: 'Looking forward to your big day!', time: '10:24 AM', read: false },
  ],
  c2: [
    { id: 'm4', conversationId: 'c2', senderId: 'pl3', content: 'I can send over the floral mockups.', time: 'Yesterday', read: true },
  ],
};

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [favorites, setFavorites] = useState<string[]>(['pl1', 'pl4']);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [plannerRequests, setPlannerRequests] = useState<Booking[]>(PLANNER_REQUESTS);
  const [conversations, setConversations] = useState<Conversation[]>(seedConvos);
  const [messages, setMessages] = useState<Record<string, Message[]>>(seedMessages);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const pushToast = (text: string) => {
    const id = Date.now();
    setToasts((t) => [...t, { id, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
  };

  // ---- AUTH ----
  const loadProfile = async (authUser: { id: string; email?: string; user_metadata?: any }) => {
    const meta = authUser.user_metadata || {};
    const { data } = await supabase.from('profiles').select('*').eq('id', authUser.id).maybeSingle();
    let profile = data as any;
    if (!profile) {
      const pendingRole = (typeof localStorage !== 'undefined' && localStorage.getItem('hn_pending_role')) as Role | null;
      const newRow = {
        id: authUser.id,
        email: authUser.email || meta.email || '',
        name: meta.name || (authUser.email ? authUser.email.split('@')[0] : 'User'),
        role: (meta.role as Role) || pendingRole || 'client',
      };
      const { data: inserted } = await supabase.from('profiles').upsert(newRow).select().maybeSingle();
      profile = inserted || newRow;
      if (typeof localStorage !== 'undefined') localStorage.removeItem('hn_pending_role');
    }
    setUser({
      id: authUser.id,
      name: profile.name || 'User',
      email: profile.email || authUser.email || '',
      role: (profile.role as Role) || 'client',
    });
  };

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(async ({ data }) => {
      if (!mounted) return;
      if (data.session?.user) await loadProfile(data.session.user);
      setAuthLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!mounted) return;
      if (session?.user) {
        await loadProfile(session.user);
      } else {
        setUser(null);
      }
      setAuthLoading(false);
    });
    return () => { mounted = false; sub.subscription.unsubscribe(); };
  }, []);

  const signUp = async (email: string, pw: string, name: string, role: Role): Promise<AuthResult> => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password: pw,
      options: { data: { name, role }, emailRedirectTo: window.location.origin },
    });
    if (error) return { error: error.message };
    if (data.session?.user) {
      await loadProfile(data.session.user);
      return {};
    }
    // No session = email confirmation required
    return { needsConfirm: true };
  };

  const signIn = async (email: string, pw: string): Promise<AuthResult> => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password: pw });
    if (error) return { error: error.message };
    if (data.user) await loadProfile(data.user);
    return {};
  };

  const signInWithGoogle = async (): Promise<AuthResult> => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    });
    if (error) return { error: error.message };
    return {};
  };

  const resetPassword = async (email: string): Promise<AuthResult> => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
    if (error) return { error: error.message };
    return {};
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  // ---- APP STATE ----
  const toggleFavorite = (id: string) =>
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const addBooking = (b: Booking) => setBookings((bs) => [b, ...bs]);
  const updateBooking = (id: string, patch: Partial<Booking>) =>
    setBookings((bs) => bs.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  const updateRequest = (id: string, status: Booking['status']) =>
    setPlannerRequests((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));

  const sendMessage = (convId: string, content: string) => {
    const msg: Message = {
      id: 'm' + Date.now(), conversationId: convId, senderId: 'me', content,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), read: true,
    };
    setMessages((m) => ({ ...m, [convId]: [...(m[convId] || []), msg] }));
    setConversations((cs) => cs.map((c) => (c.id === convId ? { ...c, lastMessage: content, time: 'Now' } : c)));
    setTimeout(() => {
      const conv = conversations.find((c) => c.id === convId);
      const reply: Message = {
        id: 'm' + Date.now() + 1, conversationId: convId, senderId: conv?.plannerId || 'pl',
        content: 'Got it — I\'ll take care of everything!', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), read: false,
      };
      setMessages((m) => ({ ...m, [convId]: [...(m[convId] || []), reply] }));
    }, 1400);
  };

  const markRead = (convId: string) =>
    setConversations((cs) => cs.map((c) => (c.id === convId ? { ...c, unread: 0 } : c)));

  return (
    <Ctx.Provider value={{
      user, authLoading, signUp, signIn, signInWithGoogle, resetPassword, logout,
      favorites, toggleFavorite, bookings, addBooking, updateBooking,
      plannerRequests, updateRequest, conversations, messages, sendMessage, markRead,
      toasts, pushToast,
    }}>
      {children}
    </Ctx.Provider>
  );
};
