import React, { useState } from 'react';
import { useStore } from './store';
import { Role, HERO_IMG } from './data';
import { Heart, Briefcase, Check } from './icons';

const AuthScreen = () => {
  const { signUp, signIn, signInWithGoogle, resetPassword, pushToast } = useStore();
  const [step, setStep] = useState<'welcome' | 'role' | 'form' | 'confirm'>('welcome');
  const [role, setRole] = useState<Role>('client');
  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const submit = async () => {
    setErr('');
    if (!email || !pw) { setErr('Please fill in all fields.'); return; }
    if (mode === 'signup' && pw.length < 6) { setErr('Password must be at least 6 characters.'); return; }
    setBusy(true);
    const res = mode === 'signup'
      ? await signUp(email.trim(), pw, name.trim() || (role === 'client' ? 'New Client' : 'New Planner'), role)
      : await signIn(email.trim(), pw);
    setBusy(false);
    if (res.error) { setErr(res.error); return; }
    if (res.needsConfirm) { setStep('confirm'); return; }
    pushToast('Welcome to Hire Now!');
  };

  const google = async () => {
    setErr('');
    localStorage.setItem('hn_pending_role', role);
    setBusy(true);
    const res = await signInWithGoogle();
    setBusy(false);
    if (res.error) setErr(res.error);
  };

  const forgot = async () => {
    if (!email) { setErr('Enter your email first.'); return; }
    const res = await resetPassword(email.trim());
    if (res.error) setErr(res.error);
    else pushToast('Password reset link sent!');
  };

  if (step === 'welcome') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <img src={HERO_IMG} alt="wedding" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-rose-950/90 via-rose-900/40 to-transparent" />
        <div className="relative z-10 flex h-full flex-col justify-end p-7 pb-10 text-white animate-[fadeUp_.6s_ease]">
          <div className="mb-auto mt-12 flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-rose-600"><Heart className="h-5 w-5" filled /></span>
            <span className="text-xl font-bold tracking-tight">Hire Now</span>
          </div>
          <h1 className="text-4xl font-extrabold leading-tight">Plan the wedding<br/>of your dreams.</h1>
          <p className="mt-3 text-white/80">Discover & book top-rated wedding planners. Beautiful celebrations, made effortless.</p>
          <button onClick={() => { setMode('signup'); setStep('role'); }} className="mt-7 w-full rounded-2xl bg-white py-4 font-bold text-rose-600 shadow-lg transition active:scale-95">Get Started</button>
          <button onClick={() => { setMode('login'); setErr(''); setStep('form'); }} className="mt-3 text-center text-sm font-medium text-white/90">I already have an account</button>
        </div>
      </div>
    );
  }

  if (step === 'role') {
    return (
      <div className="flex h-full flex-col bg-gradient-to-b from-rose-50 to-white p-6">
        <h2 className="mt-8 text-3xl font-extrabold text-gray-900">Join as a...</h2>
        <p className="mt-2 text-gray-500">Choose how you'd like to use Hire Now.</p>
        <div className="mt-8 space-y-4">
          {([
            { r: 'client' as Role, t: 'Client', d: 'Find & book the perfect wedding planner', icon: <Heart className="h-7 w-7" filled />, c: 'rose' },
            { r: 'planner' as Role, t: 'Wedding Planner', d: 'Grow your business & manage bookings', icon: <Briefcase className="h-7 w-7" />, c: 'emerald' },
          ]).map((o) => (
            <button key={o.r} onClick={() => setRole(o.r)}
              className={`flex w-full items-center gap-4 rounded-3xl border-2 p-5 text-left transition active:scale-[.98] ${role === o.r ? (o.c === 'rose' ? 'border-rose-500 bg-rose-50' : 'border-emerald-500 bg-emerald-50') : 'border-gray-200 bg-white'}`}>
              <span className={`grid h-14 w-14 place-items-center rounded-2xl ${o.c === 'rose' ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>{o.icon}</span>
              <span className="flex-1">
                <span className="block text-lg font-bold text-gray-900">{o.t}</span>
                <span className="block text-sm text-gray-500">{o.d}</span>
              </span>
              {role === o.r && <span className={`grid h-6 w-6 place-items-center rounded-full text-white ${o.c === 'rose' ? 'bg-rose-500' : 'bg-emerald-500'}`}><Check className="h-4 w-4" /></span>}
            </button>
          ))}
        </div>
        <button onClick={() => { setErr(''); setStep('form'); }} className="mt-auto w-full rounded-2xl bg-gray-900 py-4 font-bold text-white transition active:scale-95">Continue</button>
      </div>
    );
  }

  if (step === 'confirm') {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-white p-8 text-center">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-rose-100 text-rose-500"><Check className="h-10 w-10" /></div>
        <h2 className="mt-6 text-2xl font-extrabold text-gray-900">Check your email</h2>
        <p className="mt-2 text-gray-500">We sent a confirmation link to <span className="font-semibold text-gray-800">{email}</span>. Confirm your account, then log in.</p>
        <button onClick={() => { setMode('login'); setStep('form'); setErr(''); }} className="mt-7 w-full rounded-2xl bg-rose-500 py-4 font-bold text-white active:scale-95">Go to Login</button>
      </div>
    );
  }

  const accent = role === 'planner' ? 'emerald' : 'rose';
  return (
    <div className="flex h-full flex-col bg-white p-6">
      <h2 className="mt-8 text-3xl font-extrabold text-gray-900">{mode === 'signup' ? 'Create account' : 'Welcome back'}</h2>
      <p className="mt-2 text-gray-500">{mode === 'signup' ? `Sign up as a ${role}.` : 'Log in to continue.'}</p>
      <div className="mt-7 space-y-4">
        {mode === 'signup' && (
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-4 outline-none focus:border-gray-900" />
        )}
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-4 outline-none focus:border-gray-900" />
        <input value={pw} onChange={(e) => setPw(e.target.value)} type="password" placeholder="Password" onKeyDown={(e) => e.key === 'Enter' && submit()} className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-4 outline-none focus:border-gray-900" />
        {mode === 'login' && <button onClick={forgot} className="text-sm font-medium text-gray-500">Forgot password?</button>}
      </div>
      {err && <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">{err}</p>}
      <button disabled={busy} onClick={submit} className={`mt-6 flex w-full items-center justify-center gap-2 rounded-2xl py-4 font-bold text-white transition active:scale-95 disabled:opacity-60 ${accent === 'emerald' ? 'bg-emerald-600' : 'bg-rose-500'}`}>
        {busy ? <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : (mode === 'signup' ? 'Create account' : 'Log in')}
      </button>
      <button disabled={busy} onClick={google} className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-gray-200 py-4 font-semibold text-gray-700 transition active:scale-95 disabled:opacity-60">
        <span className="text-lg font-bold text-[#4285F4]">G</span> Continue with Google
      </button>
      <p className="mt-6 text-center text-sm text-gray-500">
        {mode === 'signup' ? 'Already have an account? ' : "Don't have an account? "}
        <button onClick={() => { setErr(''); setMode(mode === 'signup' ? 'login' : 'signup'); }} className="font-bold text-gray-900">{mode === 'signup' ? 'Log in' : 'Sign up'}</button>
      </p>
    </div>
  );
};

export default AuthScreen;
