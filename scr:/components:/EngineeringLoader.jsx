import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function EngineeringLoader() {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0);

  const stages = [
    'INITIALIZING SYSTEMS',
    'LOADING CORE MODULES',
    'COMPILING ASSETS',
    'READY TO LAUNCH'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 100;
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress > 25 && progress < 50) setStage(1);
    else if (progress >= 50 && progress < 75) setStage(2);
    else if (progress >= 75) setStage(3);
  }, [progress]);

  return (
    <div className="relative w-full max-w-2xl px-8">
      {/* Animated grid lines */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"
            style={{ top: `${(i + 1) * 12}%` }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 0.5 }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
          />
        ))}
      </div>

      {/* Central loading UI */}
      <div className="relative z-10 space-y-8">
        {/* Stage indicator */}
        <motion.div
          key={stage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <p className="text-blue-500 text-sm tracking-[0.4em] uppercase font-mono">
            {stages[stage]}
          </p>
        </motion.div>

        {/* Main progress bar */}
        <div className="relative">
          <div className="h-1 bg-neutral-900 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 via-blue-400 to-blue-500"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          
          {/* Progress percentage */}
          <motion.div
            className="absolute -top-8 text-xs text-neutral-500 font-mono"
            style={{ left: `${Math.min(progress, 95)}%` }}
            transition={{ duration: 0.1 }}
          >
            {progress}%
          </motion.div>
        </div>

        {/* Multiple loading bars */}
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="w-2 h-2 rounded-full bg-blue-500/50" />
              <div className="flex-1 h-0.5 bg-neutral-900 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-500/50 to-transparent"
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.3,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scanning effect */}
        <div className="relative h-16 bg-neutral-950 rounded-lg overflow-hidden border border-neutral-800">
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"
            animate={{
              x: ['-100%', '200%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-xs text-neutral-600 font-mono tracking-wider">
              SYSTEM CHECK: OK
            </p>
          </div>
        </div>
      </div>

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-blue-500" />
      <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-blue-500" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-blue-500" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-blue-500" />
    </div>
  );
}