import React, { useState } from 'react';
import { TechSkill } from '../types';
import { RotateCcw, Zap, Sparkles } from 'lucide-react';

const SHIP_SKILLS: TechSkill[] = [
  {
    name: "React & Next.js",
    level: 95,
    category: "core",
    description: "Espresso Shot style: Concentrated, robust, and lightning-fast. Building structured Single Page Applications, atomic component trees, and reactive state stores."
  },
  {
    name: "TypeScript & TSX",
    level: 90,
    category: "core",
    description: "Flat White style: Smooth, structured, and reliably balanced with static compile-time declarations to eliminate runtime errors."
  },
  {
    name: "Tailwind CSS & Framer Motion",
    level: 95,
    category: "design",
    description: "Macchiato style: Crafted with beautiful layered micro-animations, physical ease curves, and visual negative spaces."
  },
  {
    name: "Node.js & Express API Servers",
    level: 80,
    category: "core",
    description: "Cold Brew style: Slowly steeped, handles asynchronous loads gracefully, reliable backends, and full-stack integrations."
  },
  {
    name: "Google Gemini API & AI Integration",
    level: 85,
    category: "tools",
    description: "Nitro Drip style: Infused with smart AI orchestration, text generation embeddings, and agent workflows."
  }
];

export default function CoffeeMeter() {
  const [coffeeSips, setCoffeeSips] = useState(4); // Out of 4 sips left
  const [caffeineLevel, setCaffeineLevel] = useState(85); // % of caffeine productivity
  const [isBrewing, setIsBrewing] = useState(false);

  const handleSip = () => {
    if (coffeeSips > 0) {
      setCoffeeSips(prev => prev - 1);
      setCaffeineLevel(prev => Math.min(100, prev + 10));
    }
  };

  const handleRefill = () => {
    setIsBrewing(true);
    setTimeout(() => {
      setCoffeeSips(4);
      setCaffeineLevel(100);
      setIsBrewing(false);
    }, 1500);
  };

  return (
    <div id="coffee-meter-tech-section" className="space-y-6">
      <div className="flex flex-col md:flex-row gap-6 items-center border border-stone-200 p-6 bg-stone-50/50 rounded-none shadow-sm">
        {/* Interactive coffee-mug simulation */}
        <div className="flex flex-col items-center gap-3.5">
          <div className="relative w-32 h-32 flex items-center justify-center">
            {/* Cup boundary top-down look */}
            <div className="absolute w-28 h-28 bg-white rounded-full border-4 border-stone-105 shadow flex items-center justify-center overflow-hidden">
              {/* Coffee liquid */}
              <div 
                className="absolute inset-2 rounded-full transition-all duration-700 flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #2D2D2D 0%, #151515 100%)',
                  transform: `scale(${coffeeSips / 4})`,
                  opacity: coffeeSips === 0 ? 0 : 1
                }}
              >
                {/* Latte Art foam pattern inside liquid */}
                {coffeeSips > 0 && (
                  <div className="w-16 h-16 bg-white/10 rounded-full blur-xs border border-white/5 flex items-center justify-center rotate-45">
                    <div className="w-6 h-12 bg-white/5 rounded-full"></div>
                  </div>
                )}
              </div>

              {/* Ceramic cup interior reflection */}
              <div className="absolute inset-0 border border-stone-200/25 rounded-full"></div>

              {/* Empty Cup message */}
              {coffeeSips === 0 && (
                <span className="text-[9px] font-mono text-stone-400 text-center px-4 font-bold select-none leading-tight tracking-widest">
                  EMPTY MUG
                </span>
              )}
            </div>

            {/* Cup ceramic handle on the right */}
            <div className="absolute right-0 w-6 h-12 bg-white border-2 border-stone-200 rounded-r-xl shadow-xs" style={{ transform: 'translateY(-50%)', top: '50%' }}></div>
          </div>

          <div className="text-center">
            <p className="text-[9px] font-mono uppercase tracking-widest text-stone-400 font-bold">Coffee Resource</p>
            <h4 className="font-serif italic text-sm font-normal text-stone-900 mt-0.5" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
              {coffeeSips === 4 ? "Freshly Brewed Latte" : coffeeSips > 0 ? `${coffeeSips} Sips Left` : "Empty Mug"}
            </h4>
          </div>

          {/* Cup actions row */}
          <div className="flex gap-2">
            <button
              id="coffee-sip-btn"
              onClick={handleSip}
              disabled={coffeeSips === 0 || isBrewing}
              className={`px-3 py-1.5 rounded-none font-mono text-[9px] font-bold tracking-widest uppercase transition-all ${
                coffeeSips > 0 && !isBrewing
                  ? 'bg-stone-950 text-white hover:bg-stone-850 cursor-pointer' 
                  : 'bg-stone-100 text-stone-400 cursor-not-allowed border border-stone-200'
              }`}
            >
              Take a Sip
            </button>
            <button
              id="coffee-brew-btn"
              onClick={handleRefill}
              disabled={isBrewing}
              className={`px-3 py-1.5 rounded-none font-mono text-[9px] font-bold tracking-widest uppercase transition-all flex items-center gap-1 border border-stone-200 bg-white cursor-pointer hover:bg-stone-100 ${
                isBrewing ? 'text-stone-400 opacity-60' : 'text-stone-800'
              }`}
            >
              <RotateCcw className={`w-3 h-3 ${isBrewing ? 'animate-spin' : ''}`} />
              <span>{isBrewing ? 'Brewing...' : 'Refill'}</span>
            </button>
          </div>
        </div>

        {/* Dashboard productivity indicators */}
        <div className="flex-1 space-y-4 w-full">
          <div>
            <div className="flex justify-between items-baseline">
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-stone-850" />
                <span className="font-serif italic text-lg font-normal text-stone-900" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>Activity Index</span>
              </div>
              <span className="font-mono text-[10px] text-stone-850 font-bold uppercase tracking-widest">{caffeineLevel}% Productivity</span>
            </div>
            
            {/* Efficiency Indicator Bar */}
            <div className="h-1.5 bg-stone-100 rounded-none mt-2 overflow-hidden">
              <div 
                className="h-full bg-stone-900 rounded-none transition-all duration-700"
                style={{ width: `${caffeineLevel}%` }}
              ></div>
            </div>
            <p className="text-xs leading-relaxed text-stone-600 font-sans mt-2.5 font-light">
              Drinking coffee replenishes the caffeine metric and unlocks productivity multipliers for curating and coding projects.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-stone-200 pt-3">
            <div className="p-3 bg-white border border-stone-150 rounded-none">
              <span className="text-[9px] font-mono uppercase tracking-widest text-stone-400 block font-bold">Sips Taken</span>
              <span className="text-xl font-mono text-stone-900 font-semibold">{4 - coffeeSips}</span>
            </div>
            <div className="p-3 bg-white border border-stone-150 rounded-none">
              <span className="text-[9px] font-mono uppercase tracking-widest text-stone-400 block font-bold">Brain Multiplier</span>
              <span className="text-xl font-mono text-stone-900 font-semibold">x{(1 + (caffeineLevel / 100) * 0.5).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tech Stack listings with coffee visual descriptions */}
      <div className="space-y-4">
        <h4 className="text-[9px] font-mono uppercase tracking-widest text-stone-400 border-b border-stone-200 pb-2 font-bold">Professional Skill Inventory</h4>
        <div className="space-y-3.5">
          {SHIP_SKILLS.map((skill) => (
            <div 
              key={skill.name}
              className="p-5 rounded-none bg-white border border-stone-200 space-y-2 hover:border-stone-400 hover:shadow-lg transition-all"
            >
              <div className="flex justify-between items-baseline">
                <h5 className="font-serif italic text-base font-normal text-stone-900" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>{skill.name}</h5>
                <span className="text-[8px] font-mono text-stone-600 font-bold uppercase bg-stone-50 px-2 py-0.5 rounded-none border border-stone-200 tracking-wider">
                  {skill.category === 'core' ? 'Engine' : skill.category === 'design' ? 'Garnish' : 'Spice'}
                </span>
              </div>
              <p className="text-xs text-stone-600 font-sans leading-relaxed font-light">{skill.description}</p>
              
              {/* Dynamic level bar relative to Caffeine productivity */}
              <div className="h-1 bg-stone-100 rounded-none mt-2 overflow-hidden">
                <div 
                  className="h-full bg-stone-900 transition-all duration-700"
                  style={{ width: `${skill.level * (caffeineLevel / 100)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
