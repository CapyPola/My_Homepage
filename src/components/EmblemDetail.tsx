import React, { useState } from 'react';
import { DeskItem } from '../types';
import { ExternalLink, Link, Sparkles, HelpCircle } from 'lucide-react';

interface EmblemDetailProps {
  item: DeskItem;
  onUpdateLink?: (newUrl: string) => void;
}

export default function EmblemDetail({ item, onUpdateLink }: EmblemDetailProps) {
  const [url, setUrl] = useState(item.linkUrl || item.imageUrl);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateLink) {
      onUpdateLink(url);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-stone-200 pb-4">
        <div>
          <h3 className="font-serif italic text-2xl font-normal text-stone-950 flex items-center gap-2" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
            <Sparkles className="w-5 h-5 text-stone-850" />
            <span>Curated Design Emblem</span>
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">An interactive custom artifact with double-click routing.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Aspect Preview Card */}
        <div className="flex flex-col items-center justify-center bg-stone-50/50 border border-stone-200 p-6 shadow-sm">
          <div className="relative group w-48 h-48 flex items-center justify-center p-4 bg-white/40 border border-dashed border-stone-300 rounded-none mb-4">
            <img 
              src={item.imageUrl} 
              alt={item.title} 
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain filter drop-shadow-md hover:scale-105 transition-all duration-300 pointer-events-none"
            />
          </div>
          <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest font-bold">Image Frame Source</span>
        </div>

        {/* Right Configuration Card */}
        <div className="space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="border border-stone-200 p-5 bg-white space-y-3">
              <div className="flex items-center gap-2 text-stone-850 font-serif italic text-base" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
                <Link className="w-4 h-4 text-stone-600" />
                <span>Redirect Endpoint</span>
              </div>
              <p className="text-xs text-stone-600 font-light leading-relaxed">
                Configure where this emblem navigates to when you double-click or tap it on the desk workspace:
              </p>

              <form onSubmit={handleSave} className="space-y-3 pt-2">
                <div>
                  <input 
                    type="url" 
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com"
                    required
                    className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-200 focus:outline-none focus:border-stone-900 text-stone-950 font-mono"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-stone-950 hover:bg-stone-850 text-white text-[9px] font-mono font-bold tracking-widest uppercase transition-all duration-200 cursor-pointer"
                  >
                    Update URL
                  </button>
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-white border border-stone-200 text-stone-800 hover:bg-stone-50 text-[9px] font-mono font-bold tracking-widest uppercase flex items-center gap-1 cursor-pointer transition-all"
                  >
                    <span>Test Jump</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </form>

              {isSaved && (
                <p className="text-[9px] font-mono uppercase tracking-widest text-emerald-600 font-bold mt-1.5 animate-pulse">
                  ✓ URL updated successfully!
                </p>
              )}
            </div>

            {/* Micro Interaction Guide */}
            <div className="border border-stone-200 p-5 bg-stone-50/50 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs text-stone-850 font-bold uppercase tracking-wider">
                <HelpCircle className="w-4 h-4 text-stone-500" />
                <span>Workspace Directives</span>
              </div>
              <ul className="text-xs text-stone-650 space-y-2 list-disc pl-4 font-light">
                <li><strong className="font-semibold text-stone-800">Single Tap/Click:</strong> Triggers a magnificent spring-based spin-bounce rotation effect.</li>
                <li><strong className="font-semibold text-stone-800">Double Tap/Click:</strong> Navigates immediately to the customized destination link.</li>
                <li><strong className="font-semibold text-stone-800">Drag gesture:</strong> Grab, drag, and tilt to reposition on the table space.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
