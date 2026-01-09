import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import EngineeringLoader from './EngineeringLoader';

export default function HeroSection() {
  const [showInit, setShowInit] = useState(true);
  const nameLetters = "SHREYANSH DORA".split("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowInit(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.3
      }
    }
  };

  const letterVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 12 }
    }
  };

  const taglineWords = "I build, test, break, and rebuild—on purpose.".split(" ");

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 relative overflow-hidden">
      {/* Initialization sequence */}
      <AnimatePresence>
        {showInit && (
          <motion.div
            className="absolute inset-0 z-50 bg-black flex items-center justify-center"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center">
              <EngineeringLoader />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{ duration: 2, times: [0, 0.3, 0.7, 1] }}
                className="space-y-2 mt-8"
              >
                <p className="text-blue-500 text-sm tracking-[0.3em] uppercase font-mono">
                  INITIALIZING
                </p>
                <p className="text-neutral-600 text-xs tracking-widest">
                  LOADING PORTFOLIO
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent" />
      
      {/* Floating elements */}
      <motion.div
        className="absolute top-1/4 left-10 w-2 h-2 bg-blue-500 rounded-full"
        animate={{
          y: [0, -20, 0],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 3, repeat: Infinity }} />

      <motion.div
        className="absolute top-1/3 right-16 w-1 h-1 bg-orange-500 rounded-full"
        animate={{
          y: [0, 15, 0],
          opacity: [0.3, 0.8, 0.3]
        }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }} />

      <motion.div
        className="absolute bottom-1/3 left-1/4 w-1.5 h-1.5 bg-blue-400 rounded-full"
        animate={{
          y: [0, -10, 0],
          x: [0, 5, 0],
          opacity: [0.4, 0.9, 0.4]
        }}
        transition={{ duration: 4, repeat: Infinity, delay: 1 }} />

      
      <div className="relative z-10 text-center">
        {/* Name */}
        <motion.h1
          className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter mb-6"
          variants={container}
          initial="hidden"
          animate="visible">

          {nameLetters.map((letter, i) =>
          <motion.span
            key={i}
            variants={letterVariant} className="px-0.5 sm:px-1 text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold inline-block">


              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          )}
        </motion.h1>
        
        {/* Tagline */}
        <motion.div
          className="flex flex-wrap justify-center gap-x-2 text-lg sm:text-xl md:text-2xl text-neutral-400 font-light max-w-lg mx-auto"
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.08, delayChildren: 1 } }
          }}>

          {taglineWords.map((word, i) =>
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
              visible: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { duration: 0.5 }
              }
            }}
            className={word.includes("break") ? "text-orange-500" : word.includes("rebuild") ? "text-blue-500" : ""}>

              {word}
            </motion.span>
          )}
        </motion.div>
        
        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-8 text-sm text-neutral-500 tracking-widest uppercase">

          Final Year High School • Aspiring Engineer • Builder
        </motion.p>
      </div>
      
      {/* Scroll indicator - enhanced */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 cursor-pointer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.8, duration: 0.6 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })}
      >
        {/* Pulsing ring */}
        <motion.div
          className="absolute inset-0 -m-4 rounded-full border-2 border-blue-500/30"
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.5, 0, 0.5]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-3 relative"
        >
          <motion.span 
            className="text-xs tracking-[0.3em] uppercase font-semibold text-blue-500"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            SCROLL
          </motion.span>
          <motion.div
            animate={{ 
              opacity: [0.3, 1, 0.3],
              scale: [0.9, 1.1, 0.9]
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-6 h-6 text-blue-500" strokeWidth={3} />
          </motion.div>
        </motion.div>
        
        {/* Glowing effect */}
        <motion.div
          className="absolute inset-0 -m-2 blur-xl bg-blue-500/20 rounded-full"
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>);

}