import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const TRACKS = [
  {
    id: 1,
    title: "Neon Pulse",
    artist: "AI Synth",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "cyan"
  },
  {
    id: 2,
    title: "Cyber Drift",
    artist: "Neural Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "magenta"
  },
  {
    id: 3,
    title: "Midnight Grid",
    artist: "Digital Ghost",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "blue"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  const handleTrackEnd = () => {
    skipForward();
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="w-full max-w-md p-6 bg-black/40 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />

      <div className="flex items-center gap-4 mb-6">
        <div className={cn(
          "w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg animate-pulse",
          currentTrack.color === 'cyan' ? "bg-cyan-500/20 text-cyan-400 shadow-cyan-500/20" :
          currentTrack.color === 'magenta' ? "bg-magenta-500/20 text-magenta-400 shadow-magenta-500/20" :
          "bg-blue-500/20 text-blue-400 shadow-blue-500/20"
        )}>
          <Music2 className="w-8 h-8" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-white truncate uppercase tracking-tight">{currentTrack.title}</h3>
          <p className="text-sm text-white/40 font-mono uppercase tracking-widest">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative w-full h-1 bg-white/10 rounded-full mb-8 overflow-hidden group cursor-pointer">
        <motion.div
          className={cn(
            "absolute top-0 left-0 h-full rounded-full",
            currentTrack.color === 'cyan' ? "bg-cyan-500 shadow-[0_0_10px_rgba(0,255,255,0.5)]" :
            currentTrack.color === 'magenta' ? "bg-magenta-500 shadow-[0_0_10px_rgba(255,0,255,0.5)]" :
            "bg-blue-500 shadow-[0_0_10px_rgba(0,0,255,0.5)]"
          )}
          style={{ width: `${progress}%` }}
          transition={{ type: "spring", bounce: 0, duration: 0.2 }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <button 
          onClick={skipBack}
          className="p-2 text-white/60 hover:text-white transition-colors"
        >
          <SkipBack className="w-6 h-6 fill-current" />
        </button>

        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className={cn(
            "w-16 h-16 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-xl",
            currentTrack.color === 'cyan' ? "bg-cyan-500 text-black shadow-cyan-500/40" :
            currentTrack.color === 'magenta' ? "bg-magenta-500 text-black shadow-magenta-500/40" :
            "bg-blue-500 text-black shadow-blue-500/40"
          )}
        >
          {isPlaying ? (
            <Pause className="w-8 h-8 fill-current" />
          ) : (
            <Play className="w-8 h-8 fill-current ml-1" />
          )}
        </button>

        <button 
          onClick={skipForward}
          className="p-2 text-white/60 hover:text-white transition-colors"
        >
          <SkipForward className="w-6 h-6 fill-current" />
        </button>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-white/20 font-mono uppercase tracking-[0.2em]">
        <Volume2 className="w-3 h-3" />
        <span>System Audio Active</span>
      </div>
    </div>
  );
}
