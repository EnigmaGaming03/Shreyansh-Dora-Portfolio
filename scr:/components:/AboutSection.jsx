import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function AboutSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3], [100, 0]);

  const lines = [
    { text: "I don't just study engineering—", highlight: false },
    { text: "I live it.", highlight: true },
    { text: "Late nights debugging code.", highlight: false },
    { text: "Early mornings sketching ideas.", highlight: false },
    { text: "That itch when something doesn't work?", highlight: false },
    { text: "I chase it until it does.", highlight: true },
    { text: "Curiosity isn't a trait.", highlight: false },
    { text: "It's a condition.", highlight: true },
  ];

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-6 py-24 relative">
      <motion.div 
        style={{ opacity, y }}
        className="max-w-2xl"
      >
        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-blue-500 text-sm tracking-widest uppercase mb-8 block"
        >
          This Is Me
        </motion.span>
        
        <div className="space-y-4">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: i * 0.1,
                ease: [0.25, 0.1, 0.25, 1]
              }}
              viewport={{ once: true, margin: "-50px" }}
              className={`text-xl sm:text-2xl md:text-3xl font-light leading-relaxed ${
                line.highlight 
                  ? "text-white font-medium" 
                  : "text-neutral-500"
              }`}
            >
              {line.text}
            </motion.p>
          ))}
        </div>
        
        {/* Decorative line */}
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          viewport={{ once: true }}
          className="h-px bg-gradient-to-r from-blue-500 via-blue-500/50 to-transparent mt-12 origin-left"
        />
      </motion.div>
    </section>
  );
}