import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Lightbulb, FlaskConical, XCircle, RefreshCw, Rocket } from 'lucide-react';

const steps = [
  { icon: Lightbulb, label: "Design", description: "Start with a wild idea" },
  { icon: FlaskConical, label: "Test", description: "See if physics agrees" },
  { icon: XCircle, label: "Fail", description: "It usually doesn't" },
  { icon: RefreshCw, label: "Iterate", description: "Try 47 more times" },
  { icon: Rocket, label: "Ship", description: "Finally, it works" },
];

export default function ProcessSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const lineProgress = useTransform(scrollYProgress, [0.2, 0.8], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="min-h-screen px-6 py-24 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>
      
      <div className="max-w-4xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <span className="text-orange-500 text-sm tracking-widest uppercase">How I Think</span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4">
            The Process
          </h2>
          <p className="text-neutral-500 mt-4 text-lg">
            Engineering isn't about getting it right. It's about getting it wrong faster.
          </p>
        </motion.div>
        
        {/* Process visualization */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-neutral-800 -translate-x-1/2 hidden sm:block">
            <motion.div 
              className="w-full bg-gradient-to-b from-blue-500 to-orange-500"
              style={{ height: lineProgress }}
            />
          </div>
          
          {/* Steps */}
          <div className="space-y-16 sm:space-y-24">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const isLeft = i % 2 === 0;
              
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className={`flex items-center gap-8 ${isLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isLeft ? 'sm:text-right' : 'sm:text-left'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="inline-block"
                    >
                      <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                        {step.label}
                      </h3>
                      <p className="text-neutral-500 text-lg">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>
                  
                  {/* Icon node */}
                  <motion.div 
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center z-10 ${
                      i === 2 
                        ? 'bg-orange-500/20 border-2 border-orange-500/50' 
                        : i === 4
                        ? 'bg-blue-500/20 border-2 border-blue-500/50'
                        : 'bg-neutral-800 border-2 border-neutral-700'
                    }`}
                  >
                    <Icon className={`w-7 h-7 ${
                      i === 2 ? 'text-orange-500' : i === 4 ? 'text-blue-500' : 'text-neutral-400'
                    }`} />
                  </motion.div>
                  
                  {/* Spacer for alignment */}
                  <div className="flex-1 hidden sm:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
        
        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <blockquote className="text-xl sm:text-2xl text-neutral-400 italic">
            "The best engineers I know have failed more than most people have tried."
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}