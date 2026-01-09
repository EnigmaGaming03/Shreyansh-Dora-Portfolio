import React from 'react';
import { motion } from 'framer-motion';

const skillGroups = [
  {
    category: "Languages",
    skills: ["C++", "Python", "Swift", "JavaScript", "C#"]
  },
  {
    category: "Platforms",
    skills: ["SwiftUI", "React Native", "Unity", "AWS", "Node.js"]
  },
  {
    category: "Engineering",
    skills: ["CAD", "CFD Analysis", "3D Printing", "ESP32", "Arduino", "Telemetry Systems"]
  },
  {
    category: "Areas",
    skills: ["Aerodynamics", "Robotics", "Drone Systems", "App Development", "Game Dev", "UX Design"]
  }
];

export default function SkillsSection() {
  return (
    <section className="px-6 py-24 bg-neutral-950/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="text-neutral-600 text-sm tracking-widest uppercase">What I Work With</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4">
            Skills & Tools
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={groupIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-sm text-neutral-500 tracking-widest uppercase mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skillIndex}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      duration: 0.3, 
                      delay: groupIndex * 0.1 + skillIndex * 0.05 
                    }}
                    viewport={{ once: true }}
                    whileHover={{ 
                      scale: 1.05,
                      backgroundColor: "rgba(59, 130, 246, 0.1)",
                      borderColor: "rgba(59, 130, 246, 0.3)"
                    }}
                    className="px-4 py-2 rounded-lg bg-neutral-900/50 border border-neutral-800 text-neutral-300 text-sm transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}