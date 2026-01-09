import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Cpu, HeartPulse, Gamepad2, Smartphone, Trophy } from 'lucide-react';

const projects = [
  {
    icon: Trophy,
    title: "F1 in Schools – Team MACH10",
    category: "Engineering",
    description: "Led team management, aerodynamic design, and material optimization. Won Fastest Car, Best Marketing, and Best Pit Display at Singapore Nationals.",
    learned: "Speed isn't just about the car. It's about the team."
  },
  {
    icon: Cpu,
    title: "UAV Development (Search & Rescue)",
    category: "Robotics",
    description: "Built a low-cost drone with SpeedyBee F405 and dual ESP32s. System-level integration, telemetry, and practical field applications.",
    learned: "Cost-efficiency and performance aren't enemies."
  },
  {
    icon: HeartPulse,
    title: "NeuroLife",
    category: "Health Tech",
    description: "SwiftUI app for SuperAI NEXT Hackathon 2025. Mood tracking, medication reminders, and emergency data storage with AWS backend.",
    learned: "Good UX in healthcare isn't optional—it's lifesaving."
  },
  {
    icon: Gamepad2,
    title: "MACHxtreme",
    category: "Game Development",
    description: "Co-created racing game published on itch.io. High-speed action with custom mechanics and polished gameplay.",
    learned: "Collaboration turns good ideas into great games."
  },
  {
    icon: Gamepad2,
    title: "Game Dev Hackathon Winner",
    category: "Game Development",
    description: "Designed and coded a complete game under time pressure. Won first place for design, functionality, and execution.",
    learned: "Constraints breed creativity. Deadlines breed focus."
  },
  {
    icon: Smartphone,
    title: "RWCC 2023 App",
    category: "App Development",
    description: "Built full-featured app for competition. Placed third with strong UX, clean code, and feature completeness.",
    learned: "Polish matters as much as function."
  }
];

export default function ProjectsSection() {
  return (
    <section className="min-h-screen px-6 py-24">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-blue-500 text-sm tracking-widest uppercase">What I Build</span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4">
            Things I've Made
            <span className="text-neutral-600"> (and broken)</span>
          </h2>
        </motion.div>
        
        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-px bg-neutral-800" />
          
          <div className="space-y-12">
            {projects.map((item, i) => {
              const Icon = item.icon;
              
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  className="relative pl-16 sm:pl-24 group"
                >
                  {/* Icon node */}
                  <motion.div 
                    whileHover={{ scale: 1.2 }}
                    className="absolute left-0 sm:left-4 w-8 h-8 rounded-full bg-neutral-900 border-2 border-neutral-700 flex items-center justify-center group-hover:border-blue-500 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-neutral-500 group-hover:text-blue-500 transition-colors" />
                  </motion.div>
                  
                  {/* Category badge */}
                  <span className="text-xs text-neutral-600 tracking-widest uppercase">
                    {item.category}
                  </span>
                  
                  {/* Content */}
                  <h3 className="text-lg sm:text-xl font-semibold mt-1 group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-neutral-500 mt-2">
                    {item.description}
                  </p>
                  
                  {/* Lesson learned */}
                  <div className="mt-3 pt-3 border-t border-neutral-800">
                    <p className="text-sm text-neutral-600">What I learned:</p>
                    <p className="text-neutral-400 italic mt-1">"{item.learned}"</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}