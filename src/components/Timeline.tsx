import React from 'react';
import { Milestone } from '../types';
import { Sparkles, Calendar, BookOpen, GraduationCap } from 'lucide-react';

const SHIP_MILESTONES: Milestone[] = [
  {
    id: "m1",
    year: "2018 - 2020",
    title: "The Genesis",
    description: "Picked up a camera and a text editor. Discovered standard darkroom photochemistry alongside JavaScript algorithms, establishing a lifetime obsession with creative computing.",
    imageUrl: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=600",
    category: "Origins"
  },
  {
    id: "m2",
    year: "2020 - 2022",
    title: "Visual Synthesis",
    description: "Deep-dived into frontend engineering, interactive web applications, and graphic design interfaces. Learned to treat the browser canvas as a canvas for visual interactions.",
    imageUrl: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?q=80&w=600",
    category: "Studies"
  },
  {
    id: "m3",
    year: "2023 - 2025",
    title: "The Indie Lab",
    description: "Consulted for micro-studios and designed fully full-stack bespoke interactive applications. Launched several open-source design toolchains and media galleries.",
    imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600",
    category: "Professional"
  },
  {
    id: "m4",
    year: "Present",
    title: "The Digital Desk",
    description: "Designing modern physical interface paradigms online. Merging tactile elements of the real world—screws, lenses, leather, light leaks, film grain—with production code.",
    imageUrl: "https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?q=80&w=600",
    category: "Current"
  }
];

export default function Timeline() {
  return (
    <div id="timeline-film-strip-section" className="space-y-6">
      <div className="flex justify-between items-center px-1">
        <div className="space-y-1">
          <h3 className="font-serif italic text-2xl text-stone-950 font-normal" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>The Negative Film Roll</h3>
          <p className="text-xs text-stone-500 font-light">Drag or scroll horizontally along the sprocket reels to explore my journey.</p>
        </div>
      </div>

      {/* Horizontal film roll container */}
      <div className="relative w-full overflow-x-auto pb-4 pt-1 px-1 no-scrollbar scroll-smooth">
        <div className="flex gap-6 min-w-[max-content] select-none">
          {SHIP_MILESTONES.map((milestone, idx) => (
            <div 
              key={milestone.id}
              className="relative w-80 md:w-96 bg-[#EBE9E4]/20 border-y-12 border-stone-900 rounded-none overflow-hidden shadow-xl flex flex-col group/film"
              style={{
                borderColor: '#1C1C1C', 
              }}
            >
              {/* Top Film Sprocket holes tape */}
              <div className="absolute top-0 left-0 right-0 h-4 flex justify-around items-center bg-[#1C1C1C]/90 py-0.5 border-b border-stone-950">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={`sprock-top-${i}`} className="w-2.5 h-1.5 bg-white/10 rounded-none border border-black"></div>
                ))}
              </div>

              {/* Film frame workspace */}
              <div className="p-5 pt-8 pb-7 flex-1 flex flex-col justify-between space-y-4 bg-white">
                {/* Image frame */}
                <div className="relative aspect-video rounded-none overflow-hidden border border-stone-200 bg-stone-105 group">
                  <img 
                    src={milestone.imageUrl} 
                    alt={milestone.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale opacity-90 group-hover/film:grayscale-0 group-hover/film:opacity-100 transition-all duration-700"
                  />
                  {/* Film canister labeling look */}
                  <div className="absolute bottom-2 left-2 bg-stone-900 px-2 py-0.5 text-[8px] font-mono tracking-widest text-white rounded-none uppercase font-bold">
                    KODAK {milestone.id.toUpperCase()} • EXP {12 - idx}
                  </div>
                </div>

                {/* Milestone details */}
                <div className="space-y-2 text-[#2A2A2A]">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[9px] font-mono text-stone-900 font-bold tracking-widest uppercase bg-stone-100 px-2 py-0.5 border border-stone-200">
                      {milestone.category}
                    </span>
                    <span className="text-[10px] font-mono text-stone-400 font-semibold tracking-wider">
                      {milestone.year}
                    </span>
                  </div>

                  <h4 className="font-serif italic text-lg font-normal text-stone-950 group-hover/film:opacity-80 transition-colors" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
                    {milestone.title}
                  </h4>
                  
                  <p className="text-xs text-stone-600 leading-relaxed font-sans font-light line-clamp-4">
                    {milestone.description}
                  </p>
                </div>
              </div>

              {/* Bottom Film Sprocket holes tape */}
              <div className="absolute bottom-0 left-0 right-0 h-4 flex justify-around items-center bg-[#1C1C1C]/90 py-0.5 border-t border-stone-950">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={`sprock-bottom-${i}`} className="w-2.5 h-1.5 bg-white/10 rounded-none border border-black"></div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border border-stone-200 p-4 bg-[#EBE9E4]/20 flex items-center gap-3 rounded-none">
        <div className="w-8 h-8 rounded-none bg-white border border-stone-200 flex items-center justify-center text-stone-800 flex-shrink-0 shadow-sm">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="text-xs text-stone-600 leading-relaxed font-sans font-light">
          <strong>Creative Ethos:</strong> I believe coding is just another medium for capturing moments, light, and utility. Every function holds a lens to a specific human interaction.
        </div>
      </div>
    </div>
  );
}
