import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Trophy, Users, Award, Target } from 'lucide-react';

const achievements = [
  {
    icon: Trophy,
    year: "2025",
    title: "STEM Racing World Finals",
    description: "Represented Singapore with Team MACH10, showcasing advanced aerodynamics and manufacturing",
    category: "Competition",
    color: "blue"
  },
  {
    icon: Trophy,
    year: "2024",
    title: "F1 in Schools Singapore Nationals",
    description: "Won Fastest Car, Best Marketing, and Best Pit Display. Gained Singapore GP paddock exposure",
    category: "Competition",
    color: "orange"
  },
  {
    icon: Award,
    year: "2024",
    title: "Shark's Den 2024 & Wharton Investment Competition",
    description: "Developed analytical and strategic skills in finance under competitive pressure",
    category: "Finance",
    color: "blue"
  },
  {
    icon: Trophy,
    year: "2023",
    title: "Game Development Hackathon - 1st Place",
    description: "Designed and implemented complete game with top marks for coding and design",
    category: "Hackathon",
    color: "orange"
  },
  {
    icon: Target,
    year: "2023",
    title: "RWCC App Development - 3rd Place",
    description: "Built functional application emphasizing UX, code quality, and feature completeness",
    category: "Competition",
    color: "blue"
  },
  {
    icon: Award,
    year: "2023",
    title: "Komatsu Williams Engineering Academy",
    description: "Learned advanced automotive systems, simulation techniques, and real-world F1 design practices",
    category: "Program",
    color: "orange"
  },
  {
    icon: Users,
    year: "2023",
    title: "Red Cross Youth - Treasurer",
    description: "Managed finances and logistics for GIIS MedVet Chapter, supporting training camps and humanitarian events",
    category: "Leadership",
    color: "blue"
  },
  {
    icon: Target,
    year: "2023",
    title: "Ramanujan Math Competition (Junior)",
    description: "Solved advanced mathematical problems under timed conditions",
    category: "Competition",
    color: "orange"
  },
];

function AchievementCard({ achievement, index }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const x = useTransform(scrollYProgress, [0, 0.5], [index % 2 === 0 ? -50 : 50, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);

  const Icon = achievement.icon;
  const colorClass = achievement.color === "blue" ? "text-blue-500" : "text-orange-500";
  const bgColorClass = achievement.color === "blue" ? "bg-blue-500/10" : "bg-orange-500/10";
  const borderColorClass = achievement.color === "blue" ? "border-blue-500/20" : "border-orange-500/20";

  return (
    <motion.div
      ref={cardRef}
      style={{ opacity, x, scale }}
      className={`relative p-6 sm:p-8 rounded-2xl border ${borderColorClass} ${bgColorClass} backdrop-blur-sm group cursor-default`}
    >
      {/* Icon and year */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl ${bgColorClass} border ${borderColorClass} flex items-center justify-center`}>
            <Icon className={`w-5 h-5 ${colorClass}`} />
          </div>
          <div>
            <span className={`text-xs tracking-widest uppercase ${colorClass}`}>
              {achievement.category}
            </span>
            <p className="text-xs text-neutral-600 tracking-widest mt-0.5">
              {achievement.year}
            </p>
          </div>
        </div>
      </div>
      
      {/* Title */}
      <h3 className="text-xl sm:text-2xl font-bold mb-3 group-hover:text-white transition-colors">
        {achievement.title}
      </h3>
      
      {/* Description */}
      <p className="text-neutral-400 text-base leading-relaxed">
        {achievement.description}
      </p>
    </motion.div>
  );
}

export default function AchievementsSection() {
  return (
    <section className="min-h-screen px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-blue-500 text-sm tracking-widest uppercase">Proof I'm Not Just Talking</span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4">
            Things I've Done
          </h2>
        </motion.div>
        
        <div className="space-y-8">
          {achievements.map((achievement, i) => (
            <AchievementCard key={i} achievement={achievement} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}