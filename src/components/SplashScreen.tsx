'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400); // Small delay before unmounting
          return 100;
        }
        return prev + 5;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white"
      initial={{ opacity: 1 }}
      animate={{ opacity: progress === 100 ? 0 : 1 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <div className="flex flex-col items-center gap-6">
        {/* Animated Initials */}
        <div className="relative flex items-center justify-center w-24 h-24">
          <motion.div 
            className="absolute inset-0 rounded-full border-t-2 border-r-2 border-blue-500"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
          <span className="text-3xl font-light tracking-widest text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-purple-500">
            RG
          </span>
        </div>
        
        {/* Loading Bar */}
        <div className="w-48 h-[2px] bg-gray-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-xs font-mono text-gray-500 tracking-widest uppercase">
          Initializing System... {progress}%
        </div>
      </div>
    </motion.div>
  );
}