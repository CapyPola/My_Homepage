import React, { useState } from 'react';
import { Project } from '../types';
import { Camera, ExternalLink, Sparkles } from 'lucide-react';

const SHIP_PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Tactile Deck Creator",
    category: "Fullstack App",
    description: "An elegant workspace builder enabling digital artists to structure physical mockups—like books, canvas frames, and records—directly in reactive layouts with zero lag.",
    imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600",
    tags: ["React", "Tailwind CSS", "Motion", "Canvas"],
    year: "2026"
  },
  {
    id: "p2",
    title: "Phono Records Synth",
    category: "Audio Engineering",
    description: "In-browser virtual audio console that loads custom vintage audio components (vinyl player dials, cassette decks, 3-band analog equalizers) and translates high fidelity acoustic streams.",
    imageUrl: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=600",
    tags: ["HTML5 Web Audio", "React", "TypeScript"],
    year: "2025"
  },
  {
    id: "p3",
    title: "Sunder Creative Studio",
    category: "Visual Identity",
    description: "A gorgeous website for premium architecture, photography and visual editorial design, centering on large custom negative canvas grids and asymmetrical frame transitions.",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600",
    tags: ["Next.js", "Framer Motion", "Tailwind"],
    year: "2024"
  }
];

export default function Portfolio() {
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const categories = ['all', 'Fullstack App', 'Audio Engineering', 'Visual Identity'];

  const filteredProjects = filterCategory === 'all' 
    ? SHIP_PROJECTS
    : SHIP_PROJECTS.filter(p => p.category === filterCategory);

  return (
    <div id="portfolio-camera-section" className="space-y-6">
      {/* Visual header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-stone-200 pb-4">
        <div>
          <h3 className="font-serif italic text-2xl font-normal text-stone-950 flex items-center gap-2">
            <Camera className="w-5 h-5 text-stone-850" />
            <span>Project Darkroom</span>
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">Capturing raw digital ideas into living human interfaces.</p>
        </div>

        {/* Categories selector */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1 rounded-none text-[9px] font-mono leading-none tracking-widest uppercase transition-all border ${
                filterCategory === cat 
                  ? 'bg-stone-950 text-white border-stone-950 font-bold' 
                  : 'bg-[#EBE9E4]/20 hover:bg-[#EBE9E4]/60 text-stone-600 border-stone-200'
              }`}
            >
              {cat === 'all' ? 'All Works' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid listing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((p) => (
          <div 
            key={p.id}
            className="group/proj flex flex-col justify-between bg-white border border-stone-200 rounded-none overflow-hidden hover:shadow-2xl hover:border-stone-400 transition-all duration-300"
          >
            {/* Top aspect photography */}
            <div className="relative aspect-video overflow-hidden bg-[#EBE9E4] border-b border-stone-200">
              <img 
                src={p.imageUrl} 
                alt={p.title} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover/proj:scale-[1.02] transition-transform duration-700 opacity-90 group-hover/proj:opacity-100"
              />
              {/* Year badge styled like raw printed labeling tape */}
              <div className="absolute top-3 left-3 bg-white tracking-widest font-mono text-[9px] font-semibold text-stone-900 rounded-none px-2 py-0.5 border border-stone-200 shadow-sm">
                DEV {p.year}
              </div>
            </div>

            {/* Content info area */}
            <div className="p-5 space-y-3.5 flex-1 flex flex-col justify-between">
              <div className="space-y-1.5">
                <span className="text-[9px] uppercase font-mono tracking-widest font-bold text-stone-450">{p.category}</span>
                <h4 className="font-serif italic text-lg font-normal text-stone-900 group-hover/proj:opacity-80 transition-colors leading-tight">{p.title}</h4>
                <p className="text-xs text-stone-600 leading-relaxed font-sans font-light">{p.description}</p>
              </div>

              {/* Tag listings & actions */}
              <div className="pt-2 flex flex-col gap-3 justify-end animate-fade-in">
                <div className="flex flex-wrap gap-1">
                  {p.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="text-[9px] font-mono text-stone-600 bg-stone-50 px-1.5 py-0.5 rounded-none border border-stone-150"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="w-full border-t border-stone-100 pt-3 flex justify-between items-center text-[9px] font-mono font-bold uppercase text-stone-500 tracking-widest">
                  <span>Open Beta Sandbox</span>
                  <button className="flex items-center gap-1.5 text-stone-900 hover:line-through transition-all py-1 px-3 border border-stone-200 cursor-pointer text-[9px] uppercase font-bold tracking-widest bg-white">
                    <span>Inspect</span>
                    <ExternalLink className="w-3 h-3 text-stone-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-5 rounded-none border border-dashed border-stone-300 bg-stone-50/50 flex flex-col items-center justify-center text-center space-y-2 py-8">
        <Sparkles className="w-5 h-5 text-stone-400" />
        <h5 className="font-serif italic text-sm text-stone-900 font-semibold">Interested in building together?</h5>
        <p className="text-xs text-stone-650 max-w-sm font-sans leading-relaxed font-light">
          Click on the leather journal or letter notebook below to sign the guestbook, and let's configure an appointment!
        </p>
      </div>
    </div>
  );
}
