import React, { useState, useEffect } from 'react';
import { GuestbookMessage } from '../types';
import { Send, Heart, Star, BadgeCheck, Coffee, Sparkles } from 'lucide-react';

const STATIC_INITIAL_MESSAGES: GuestbookMessage[] = [
  {
    id: "g1",
    name: "Sarah Jenkins",
    email: "sarah@inter.co",
    content: "Absolutely blown away by the tactile design of this desk interface! Dragging the vintage SLR and watching the vinyl needle pivot is sheer physical delight. Love the music loop too!",
    timestamp: "June 10, 2026",
    stamp: "approved"
  },
  {
    id: "g2",
    name: "Marcus Aurelius",
    email: "marcus@rome.io",
    content: "A beautiful personal digital space. It feels warm and human, unlike most modern corporate grids. Double-clicking to zoom into childhood photos in the Polaroid is a beautiful touch.",
    timestamp: "June 12, 2026",
    stamp: "star"
  }
];

export default function Guestbook() {
  const [messages, setMessages] = useState<GuestbookMessage[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [content, setContent] = useState('');
  const [activeStamp, setActiveStamp] = useState('approved');
  const [stampSuccess, setStampSuccess] = useState(false);

  // Load guestbook messages on mounting
  useEffect(() => {
    const saved = localStorage.getItem('cozy_desk_guestbook');
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        setMessages(STATIC_INITIAL_MESSAGES);
      }
    } else {
      setMessages(STATIC_INITIAL_MESSAGES);
      localStorage.setItem('cozy_desk_guestbook', JSON.stringify(STATIC_INITIAL_MESSAGES));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) return;

    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });

    const newMessage: GuestbookMessage = {
      id: `g-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      content: content.trim(),
      timestamp: formattedDate,
      stamp: activeStamp
    };

    const updated = [newMessage, ...messages];
    setMessages(updated);
    localStorage.setItem('cozy_desk_guestbook', JSON.stringify(updated));

    // Reset Form
    setName('');
    setEmail('');
    setContent('');
    setStampSuccess(true);
    setTimeout(() => setStampSuccess(false), 3000);
  };

  const getStampIcon = (stamp: string) => {
    switch (stamp) {
      case 'heart':
        return <Heart className="w-4 h-4 text-red-500 fill-red-500/10" />;
      case 'star':
        return <Star className="w-4 h-4 text-stone-750 fill-stone-700/10" />;
      case 'coffee':
        return <Coffee className="w-4 h-4 text-[#2A2A2A]" />;
      case 'approved':
      default:
        return <BadgeCheck className="w-4 h-4 text-stone-850" />;
    }
  };

  const getStampLabel = (stamp: string) => {
    switch (stamp) {
      case 'heart': return 'With Love';
      case 'star': return 'Stellar!';
      case 'coffee': return 'Espresso';
      case 'approved':
      default: return 'Curated';
    }
  };

  return (
    <div id="guestbook-notebook-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 scale-[0.99] origin-top h-full">
      {/* Sign the book - Clean White Card */}
      <div className="lg:col-span-5 bg-stone-50/50 border border-stone-200 p-6 rounded-none shadow-sm space-y-4 text-stone-850 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="border-b border-stone-200 pb-3">
            <h3 className="font-serif italic text-2xl font-normal text-stone-950" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>Inscribe Guestbook</h3>
            <p className="text-xs text-stone-500 font-sans tracking-wide mt-0.5 font-light">Leave a small stamp to verify your visit.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 pt-1">
            <div>
              <label className="block text-[9px] font-mono tracking-widest text-stone-400 uppercase mb-1 font-bold">Your Name</label>
              <input 
                id="guestbook-input-name"
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Sarah Jenkins" 
                className="w-full px-3 py-2 text-xs bg-white border border-stone-200 rounded-none focus:outline-none focus:border-stone-900 text-stone-950 font-serif italic placeholder:text-stone-300"
              />
            </div>

            <div>
              <label className="block text-[9px] font-mono tracking-widest text-stone-400 uppercase mb-1 font-bold">Your Email (Private)</label>
              <input 
                id="guestbook-input-email"
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="sarah@inter.co" 
                className="w-full px-3 py-2 text-xs bg-white border border-stone-200 rounded-none focus:outline-none focus:border-stone-900 text-stone-950 font-serif italic placeholder:text-stone-300"
              />
            </div>

            <div>
              <label className="block text-[9px] font-mono tracking-widest text-stone-400 uppercase mb-1 font-bold">Thoughts & Signatures</label>
              <textarea 
                id="guestbook-input-message"
                required
                rows={3}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your brief thoughts here..."
                className="w-full px-3 py-2 text-xs bg-white border border-stone-200 rounded-none focus:outline-none focus:border-stone-900 text-stone-950 font-sans font-light leading-relaxed placeholder:text-stone-300"
              ></textarea>
            </div>

            {/* Ink Stamp selector */}
            <div>
              <label className="block text-[9px] font-mono tracking-widest text-stone-400 uppercase mb-1.5 font-bold">Select Stamp Accent</label>
              <div className="grid grid-cols-4 gap-1.5">
                {['approved', 'heart', 'star', 'coffee'].map((stamp) => (
                  <button
                    key={stamp}
                    type="button"
                    onClick={() => setActiveStamp(stamp)}
                    className={`flex flex-col items-center gap-1 py-2 px-1 rounded-none border text-[8px] font-mono font-bold uppercase tracking-wider transition-all ${
                      activeStamp === stamp 
                        ? 'border-stone-950 bg-stone-950 text-white' 
                        : 'border-stone-200 bg-white hover:bg-stone-50 text-stone-600'
                    }`}
                  >
                    <div className={activeStamp === stamp ? 'invert' : ''}>
                      {getStampIcon(stamp)}
                    </div>
                    <span className="truncate max-w-full text-[7px] mt-0.5">{getStampLabel(stamp)}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              id="guestbook-submit-btn"
              type="submit"
              className="w-full py-3 bg-stone-950 hover:bg-stone-850 text-white rounded-none font-mono text-[9px] font-bold tracking-widest uppercase transition-all shadow hover:shadow-lg flex items-center justify-center gap-2 mt-2 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Apply Ink Stamp & Sign</span>
            </button>
          </form>
        </div>

        {stampSuccess && (
          <div className="mt-4 p-2 border border-stone-300 bg-stone-50 text-stone-900 text-[10px] rounded-none font-mono flex items-center gap-1.5 justify-center tracking-wide uppercase font-bold">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            <span>Stamp registered.</span>
          </div>
        )}
      </div>

      {/* Guestbook list view */}
      <div className="lg:col-span-7 flex flex-col gap-4 overflow-y-auto max-h-[460px] pr-1 no-scrollbar bg-white">
        <div className="sticky top-0 bg-white py-1 border-b border-stone-200 z-10 flex justify-between items-center">
          <span className="text-[9px] font-mono text-stone-400 uppercase tracking-widest font-bold">Journal Log Receipts ({messages.length})</span>
        </div>

        <div className="space-y-4">
          {messages.map((msg) => (
            <div 
              key={msg.id}
              className="relative p-5 bg-white border border-stone-200 rounded-none shadow-sm text-stone-800 space-y-3 hover:border-stone-400 transition-all flex justify-between items-start gap-4 overflow-hidden"
            >
              <div className="space-y-2 flex-1">
                <div className="flex justify-between items-baseline gap-2 flex-wrap pb-1 border-b border-stone-100">
                  <h4 className="font-serif italic text-base font-normal text-stone-900" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>{msg.name}</h4>
                  <span className="text-[9px] font-mono text-stone-400 uppercase font-semibold tracking-wider">{msg.timestamp}</span>
                </div>
                <p className="text-xs text-stone-600 font-sans leading-relaxed font-light">{msg.content}</p>
              </div>

              {/* Stamped mark overlay */}
              <div 
                className="w-14 h-14 rounded-none border-2 border-dashed flex flex-col items-center justify-center font-mono text-[7px] uppercase font-bold p-1 select-none flex-shrink-0 relative -right-1"
                style={{
                  color: '#2A2A2A',
                  borderColor: '#EBE9E4',
                  transform: 'rotate(-4deg)',
                  boxShadow: 'inset 0 0 0 1px #F3F1ED',
                  backgroundColor: '#FAF9F6'
                }}
              >
                {getStampIcon(msg.stamp)}
                <span className="mt-1 tracking-tighter whitespace-nowrap text-[6px]">{getStampLabel(msg.stamp)}</span>
              </div>
            </div>
          ))}

          {messages.length === 0 && (
            <div className="text-center py-10 text-stone-400 font-sans text-xs">
              The journal ledger is currently blank. Be the first to ink your stamp!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
