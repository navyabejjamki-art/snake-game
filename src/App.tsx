/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Github, Twitter } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen w-full relative flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 neon-grid pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-magenta-500/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Header */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 mb-12 text-center"
      >
        <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          Neon <span className="text-cyan-400">Beats</span>
        </h1>
        <p className="text-xs md:text-sm font-mono uppercase tracking-[0.5em] text-cyan-500/60 mt-2">
          Retro Arcade & Neural Soundscape
        </p>
      </motion.header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-12 w-full max-w-7xl">
        {/* Left Side: Info/Stats (Optional) */}
        <div className="hidden xl:flex flex-col gap-8 w-64">
          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-4">System Status</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs text-white/60">Latency</span>
                <span className="text-xs text-cyan-400 font-mono">12ms</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-white/60">Buffer</span>
                <span className="text-xs text-magenta-400 font-mono">100%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-white/60">Uptime</span>
                <span className="text-xs text-white font-mono">99.9%</span>
              </div>
            </div>
          </div>
          
          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-4">Controls</h4>
            <ul className="text-[10px] space-y-2 text-white/60 font-mono">
              <li>• ARROWS TO MOVE</li>
              <li>• SPACE TO PAUSE</li>
              <li>• ESC TO RESET</li>
            </ul>
          </div>
        </div>

        {/* Center: Game */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <SnakeGame />
        </motion.div>

        {/* Right Side: Music Player */}
        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="w-full lg:w-auto"
        >
          <MusicPlayer />
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 mt-16 flex items-center gap-8 text-white/20"
      >
        <a href="#" className="hover:text-cyan-400 transition-colors"><Github className="w-5 h-5" /></a>
        <a href="#" className="hover:text-magenta-400 transition-colors"><Twitter className="w-5 h-5" /></a>
        <span className="text-[10px] font-mono uppercase tracking-widest">© 2026 NEON BEATS LABS</span>
      </motion.footer>
    </div>
  );
}

