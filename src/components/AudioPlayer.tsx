import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, Volume2, Disc, Music, AlertCircle } from 'lucide-react';

interface Track {
  title: string;
  artist: string;
  url: string;
  duration: string;
}

const SHIFT_COZY_TRACKS: Track[] = [
  {
    title: "Morning Breeze",
    artist: "Lofi Cafe Studio",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "6:12"
  },
  {
    title: "Rainy Espresso",
    artist: "Acoustic Jazz Ensemble",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "7:05"
  },
  {
    title: "Dreamy Highway",
    artist: "Vintage Synthwave",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    duration: "5:02"
  }
];

interface AudioPlayerProps {
  isRecordPlaying: boolean;
  setIsRecordPlaying: (playing: boolean) => void;
}

export default function AudioPlayer({ isRecordPlaying, setIsRecordPlaying }: AudioPlayerProps) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [isPlaying, setIsPlaying] = useState(isRecordPlaying);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("0:00");
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const tracker = SHIFT_COZY_TRACKS[currentTrackIndex];

  // Sync state with parent's vinyl status
  useEffect(() => {
    setIsPlaying(isRecordPlaying);
    if (audioRef.current) {
      if (isRecordPlaying) {
        audioRef.current.play().catch(err => {
          console.warn("Audio play blocked by browser policy:", err);
          setIsRecordPlaying(false);
          setIsPlaying(false);
          setAudioError("Click Play to unlock audio");
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isRecordPlaying, setIsRecordPlaying]);

  // Track switching effect
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = tracker.url;
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(() => {
          setIsRecordPlaying(false);
          setIsPlaying(false);
        });
      }
    }
    setProgress(0);
    setCurrentTime("0:00");
    setAudioError(null);
  }, [currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    setAudioError(null);
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      setIsRecordPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
          setIsRecordPlaying(true);
        })
        .catch(err => {
          console.error("Audio trigger failed:", err);
          setAudioError("Audio play was restricted. Click again!");
        });
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % SHIFT_COZY_TRACKS.length);
    setIsPlaying(true);
    setIsRecordPlaying(true);
  };

  const onTimeUpdate = () => {
    if (!audioRef.current) return;
    const current = audioRef.current.currentTime;
    const duration = audioRef.current.duration || 1;
    setProgress((current / duration) * 100);

    const mins = Math.floor(current / 60);
    const secs = Math.floor(current % 60);
    setCurrentTime(`${mins}:${secs < 10 ? '0' : ''}${secs}`);
  };

  const onProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    const duration = audioRef.current.duration || 0;
    audioRef.current.currentTime = duration * percentage;
  };

  return (
    <div id="audio-player-console" className="bg-white border border-stone-200 p-6 text-[#2A2A2A] shadow-lg flex flex-col md:flex-row items-center gap-6 rounded-none">
      {/* Vinyl record spinning miniature */}
      <div className="relative w-24 h-24 flex-shrink-0 flex items-center justify-center">
        <audio
          ref={audioRef}
          src={tracker.url}
          onTimeUpdate={onTimeUpdate}
          onEnded={handleNext}
        />
        {/* Record disc */}
        <div 
          className={`absolute inset-0 bg-neutral-905 rounded-full border border-neutral-950 shadow-xl flex items-center justify-center ${isPlaying ? 'animate-spin' : ''}`}
          style={{ animationDuration: '8s', backgroundColor: '#1C1C1C' }}
        >
          {/* Inner groove lines */}
          <div className="absolute inset-2 border border-neutral-800/40 rounded-full"></div>
          <div className="absolute inset-4 border border-neutral-700/30 rounded-full"></div>
          <div className="absolute inset-6 border border-neutral-850/40 rounded-full"></div>
          {/* Label */}
          <div className="w-10 h-10 bg-[#EBE9E4] rounded-full flex items-center justify-center text-[7px] font-mono font-bold text-stone-900 select-none">
            LP-01
          </div>
          {/* Center spindle hole */}
          <div className="absolute w-2.5 h-2.5 bg-neutral-900 rounded-full border border-neutral-800"></div>
        </div>

        {/* Tone Arm overlay style */}
        <div 
          className="absolute -top-1 -right-1 w-8 h-14 origin-top-right transition-transform duration-700 pointer-events-none"
          style={{ 
            transform: isPlaying ? 'rotate(18deg)' : 'rotate(-10deg)',
          }}
        >
          {/* Brass tonearm neck */}
          <div className="w-1.5 h-12 bg-stone-300 border border-stone-400 rounded-full mx-auto relative shadow-md">
            {/* Tone arm head shell/cartridge */}
            <div className="absolute -bottom-1 -left-1.5 w-3 h-4 bg-stone-800 rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Control Details Panel */}
      <div className="flex-1 w-full space-y-3.5">
        <div>
          <div className="flex items-center gap-1.5">
            <Music className="w-3.5 h-3.5 text-stone-850 animate-pulse" />
            <span className="text-[9px] uppercase font-mono tracking-widest text-stone-400 font-bold">Currently Spinning</span>
          </div>
          <h4 className="font-serif italic text-lg font-normal text-stone-950 leading-tight line-clamp-1 mt-0.5" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>{tracker.title}</h4>
          <p className="text-xs text-stone-500 font-sans tracking-wide font-light">{tracker.artist}</p>
        </div>

        {/* Progress bar */}
        <div className="space-y-1">
          <div 
            onClick={onProgressBarClick}
            className="h-1 bg-stone-100 rounded-none overflow-hidden cursor-pointer relative hover:h-1.5 transition-all"
          >
            <div 
              className="h-full bg-stone-900 rounded-none transition-all duration-100"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between items-center text-[9px] font-mono text-stone-400 font-semibold">
            <span>{currentTime}</span>
            <span>{tracker.duration}</span>
          </div>
        </div>

        {/* Buttons and volume row */}
        <div className="flex flex-wrap items-center gap-4 justify-between pt-1">
          <div className="flex items-center gap-2.5">
            <button 
              id="audio-play-toggle"
              onClick={togglePlay}
              className="px-4 py-2 bg-stone-950 hover:bg-stone-850 text-white shadow-md hover:scale-102 active:scale-98 transition-all text-[9px] font-mono font-bold uppercase tracking-widest flex items-center gap-1.5 rounded-none"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3 h-3 fill-current" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 fill-current" />
                  <span>Spin Play</span>
                </>
              )}
            </button>
            <button 
              id="audio-next-track"
              onClick={handleNext}
              className="p-2 bg-stone-100 hover:bg-stone-200 text-stone-800 transition-all cursor-pointer rounded-none"
              title="Next cozy track"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Volume control */}
          <div className="flex items-center gap-2">
            <Volume2 className="w-3.5 h-3.5 text-stone-400" />
            <input 
              id="audio-volume-slider"
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-16 md:w-20 accent-stone-950 cursor-pointer h-1 bg-stone-100 appearance-none hover:bg-stone-200"
            />
          </div>
        </div>

        {audioError && (
          <div className="mt-2 text-[9px] text-[#2A2A2A] flex items-center gap-1 font-mono tracking-wider uppercase font-semibold">
            <AlertCircle className="w-3 h-3 text-stone-700" />
            <span>{audioError}</span>
          </div>
        )}
      </div>
    </div>
  );
}
