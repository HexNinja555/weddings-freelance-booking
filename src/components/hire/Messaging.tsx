import React, { useState, useRef, useEffect } from 'react';
import { useStore } from './store';
import { Back, Send, Chat } from './icons';

export const ConversationList = ({ onOpen }: { onOpen: (id: string) => void }) => {
  const { conversations } = useStore();
  return (
    <div>
      <div className="sticky top-0 z-10 bg-white px-5 pb-3 pt-6">
        <h1 className="text-2xl font-extrabold text-gray-900">Messages</h1>
      </div>
      <div className="divide-y divide-gray-50">
        {conversations.map((c) => (
          <button key={c.id} onClick={() => onOpen(c.id)} className="flex w-full items-center gap-3 px-5 py-3.5 text-left transition active:bg-gray-50">
            <img src={c.avatar} alt="" className="h-12 w-12 rounded-2xl object-cover" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between"><span className="font-bold text-gray-900">{c.name}</span><span className="text-xs text-gray-400">{c.time}</span></div>
              <div className="flex items-center justify-between">
                <span className={`truncate text-sm ${c.unread ? 'font-semibold text-gray-800' : 'text-gray-500'}`}>{c.lastMessage}</span>
                {c.unread > 0 && <span className="ml-2 grid h-5 min-w-5 place-items-center rounded-full bg-rose-500 px-1.5 text-[11px] font-bold text-white">{c.unread}</span>}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export const ChatView = ({ convId, onBack }: { convId: string; onBack: () => void }) => {
  const { conversations, messages, sendMessage, markRead } = useStore();
  const conv = conversations.find((c) => c.id === convId)!;
  const msgs = messages[convId] || [];
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { markRead(convId); }, [convId]);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs.length, typing]);

  const send = () => {
    if (!text.trim()) return;
    sendMessage(convId, text.trim());
    setText('');
    setTyping(true);
    setTimeout(() => setTyping(false), 1500);
  };

  return (
    <div className="flex h-full flex-col bg-gray-50">
      <div className="flex items-center gap-3 border-b border-gray-100 bg-white px-4 py-3">
        <button onClick={onBack} className="grid h-9 w-9 place-items-center rounded-full bg-gray-100 active:scale-90"><Back className="h-5 w-5" /></button>
        <img src={conv.avatar} alt="" className="h-10 w-10 rounded-xl object-cover" />
        <div><p className="font-bold text-gray-900">{conv.name}</p><p className="text-xs text-emerald-500">● Online</p></div>
      </div>
      <div className="flex-1 space-y-2 overflow-y-auto p-4">
        {msgs.map((m) => (
          <div key={m.id} className={`flex ${m.senderId === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm shadow-sm animate-[fadeUp_.3s_ease] ${m.senderId === 'me' ? 'rounded-br-md bg-rose-500 text-white' : 'rounded-bl-md bg-white text-gray-800'}`}>
              {m.content}
              <div className={`mt-1 text-[10px] ${m.senderId === 'me' ? 'text-white/70' : 'text-gray-400'}`}>{m.time}{m.senderId === 'me' && (m.read ? ' · Read' : ' · Sent')}</div>
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start"><div className="rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm"><span className="flex gap-1">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-gray-300" style={{ animationDelay: `${i * 0.15}s` }} />)}</span></div></div>
        )}
        <div ref={endRef} />
      </div>
      <div className="flex items-center gap-2 border-t border-gray-100 bg-white p-3 pb-5">
        <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder="Type a message…" className="flex-1 rounded-full bg-gray-100 px-4 py-3 text-sm outline-none" />
        <button onClick={send} className="grid h-11 w-11 place-items-center rounded-full bg-rose-500 text-white transition active:scale-90"><Send className="h-5 w-5" /></button>
      </div>
    </div>
  );
};
