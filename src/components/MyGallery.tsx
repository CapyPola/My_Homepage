import React, { useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Calendar, MapPin, Layers } from 'lucide-react';

interface PolaroidMoment {
  id: string;
  caption: string;
  location: string;
  date: string;
  imageUrl: string;
  rotation: number;
}

const SHIP_MOMENTS: PolaroidMoment[] = [
  {
    id: "photo1",
    caption: "Sunset over Amalfi",
    location: "Positano, Italy",
    date: "July 2025",
    imageUrl: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?q=80&w=600",
    rotation: -2
  },
  {
    id: "photo2",
    caption: "Nordic Winter Solstice",
    location: "Lofoten, Norway",
    date: "January 2024",
    imageUrl: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=600",
    rotation: 3
  },
  {
    id: "photo3",
    caption: "First Sunlight on the Peak",
    location: "Mount Rainier, USA",
    date: "September 2024",
    imageUrl: "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=600",
    rotation: -1
  },
  {
    id: "photo4",
    caption: "Cozy Studio Workspace",
    location: "Stockholm, Sweden",
    date: "November 2025",
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=600",
    rotation: 4
  }
];

export default function MyGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevPhoto = () => {
    setCurrentIndex((prev) => (prev === 0 ? SHIP_MOMENTS.length - 1 : prev - 1));
  };

  const nextPhoto = () => {
    setCurrentIndex((prev) => (prev === SHIP_MOMENTS.length - 1 ? 0 : prev + 1));
  };

  const activePhoto = SHIP_MOMENTS[currentIndex];

  return (
    <div id="gallery-polaroid-moment-section" className="flex flex-col items-center space-y-6 pt-2">
      {/* Photo slide workspace view */}
      <div className="flex justify-between items-center w-full max-w-sm px-1">
        <div className="space-y-0.5">
          <h3 className="font-serif italic text-lg font-normal text-stone-950" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>The Polaroid Registry</h3>
          <p className="text-[9px] text-stone-400 uppercase tracking-widest font-mono font-bold">Archives ({currentIndex + 1} of {SHIP_MOMENTS.length})</p>
        </div>
        
        {/* Navigation toggles */}
        <div className="flex items-center gap-1">
          <button 
            id="gallery-prev"
            onClick={prevPhoto}
            className="p-1 px-2.5 bg-white border border-stone-200 text-stone-800 transition-all cursor-pointer hover:bg-stone-50 rounded-none text-xs"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button 
            id="gallery-next"
            onClick={nextPhoto}
            className="p-1 px-2.5 bg-white border border-stone-200 text-stone-800 transition-all cursor-pointer hover:bg-stone-50 rounded-none text-xs"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Photographic Print card */}
      <div 
        className="relative bg-white p-4 pb-12 rounded-none shadow-xl border border-stone-200 max-w-xs w-full flex flex-col items-center group transition-transform duration-500 bg-[#FAF9F6]"
        style={{
          transform: `rotate(${activePhoto.rotation}deg)`,
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.06)'
        }}
      >
        {/* Image inside Polaroid frame */}
        <div className="relative aspect-square w-full bg-stone-100 border border-stone-200 rounded-none select-none">
          <img 
            src={activePhoto.imageUrl} 
            alt={activePhoto.caption} 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover grayscale opacity-95 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
          />
          {/* Subtle camera lens glare effect overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none"></div>
        </div>

        {/* Polaroid bottom border margin: Handwritten metadata */}
        <div className="w-full pt-5 px-1 pb-1 flex flex-col space-y-1">
          <h4 
            className="font-serif italic text-base text-stone-900 leading-tight text-center tracking-wide"
            style={{ 
              fontFamily: '"Playfair Display", Georgia, serif', 
            }}
          >
            {activePhoto.caption}
          </h4>

          <div className="flex items-center justify-between text-[9px] text-stone-500 font-mono pt-3 border-t border-stone-100/85">
            <span className="flex items-center gap-1 font-semibold uppercase tracking-wider">
              <MapPin className="w-3 h-3 text-stone-400" />
              <span>{activePhoto.location}</span>
            </span>
            <span className="flex items-center gap-1 font-semibold uppercase tracking-wider">
              <Calendar className="w-3 h-3 text-stone-400" />
              <span>{activePhoto.date}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Onboarding text description */}
      <div className="max-w-xs text-center border-t border-stone-200 pt-4 px-2">
        <p className="text-xs text-stone-550 leading-relaxed font-sans font-light">
          These elements represent snaps of actual visual compositions, captures of travels and textures. I carry a lens in my pack wherever I explore.
        </p>
      </div>
    </div>
  );
}
