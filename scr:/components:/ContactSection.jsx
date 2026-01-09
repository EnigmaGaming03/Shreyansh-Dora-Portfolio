import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, ArrowUpRight } from 'lucide-react';

const links = [
  { icon: Mail, label: "Email", href: "mailto:dorashreyansh@gmail.com", value: "dorashreyansh@gmail.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/shreyansh-dora-7aba112a1/", value: "Shreyansh Dora" },
];

export default function ContactSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 py-24 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-500/5 via-transparent to-transparent" />
      
      <div className="max-w-2xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-blue-500 text-sm tracking-widest uppercase">Let's Connect</span>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mt-6 leading-tight">
            If you like building things
            <br />
            <span className="text-neutral-500">—or breaking them—</span>
            <br />
            let's talk.
          </h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="text-neutral-500 text-lg mt-8 max-w-md mx-auto"
          >
            I'm always looking for interesting problems to solve, people to learn from, and things to build.
          </motion.p>
        </motion.div>
        
        {/* Contact links */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col gap-4 max-w-md mx-auto"
        >
          {links.map((link, i) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={i}
                href={link.href}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center gap-3 p-4 rounded-xl bg-neutral-900/50 border border-neutral-800 hover:border-blue-500/50 transition-colors"
              >
                <Icon className="w-5 h-5 text-neutral-500 group-hover:text-blue-500 transition-colors" />
                <div className="text-left flex-1 min-w-0">
                  <p className="text-xs text-neutral-600">{link.label}</p>
                  <p className="text-sm text-neutral-300 truncate">{link.value}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-neutral-600 group-hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-all" />
              </motion.a>
            );
          })}
        </motion.div>
        
        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-24 pt-8 border-t border-neutral-800"
        >
          <p className="text-neutral-600 text-sm">
            Designed & built by Shreyansh Dora © {new Date().getFullYear()}
          </p>
          <p className="text-neutral-700 text-xs mt-2">
            Made with curiosity, caffeine, and way too many late nights.
          </p>
        </motion.div>
      </div>
    </section>
  );
}