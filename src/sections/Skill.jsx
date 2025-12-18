import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

const skillCategories = {
  Frontend: ["React", "Tailwind CSS"],
  Backend: ["Node.js", "FastAPI"],
  Database: ["MongoDB"],
};

const skills = [
  { name: "React", category: "Frontend", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Tailwind CSS", category: "Frontend", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Node.js", category: "Backend", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "FastAPI", category: "Backend", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
  { name: "MongoDB", category: "Database", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
];

export default function SkillsSection() {
  const [filter, setFilter] = useState("All");
  const loopRef = useRef();
  const x = useMotionValue(0);
  const containerRef = useRef();

  // Parallax background
  const parallaxX = useTransform(x, [0, 200], [0, -50]);

  // Auto Loop + Drag
  useEffect(() => {
    let pos = 0;
    const speed = 0.5;
    let animationId;
    
    const animate = () => {
      pos += speed;
      if (loopRef.current) {
        loopRef.current.style.transform = `translateX(${-pos}px)`;
        if (Math.abs(pos) >= loopRef.current.scrollWidth / 2) pos = 0;
      }
      animationId = requestAnimationFrame(animate);
    };
    
    animationId = requestAnimationFrame(animate);
    
    return () => cancelAnimationFrame(animationId);
  }, [filter]);

  const filteredSkills = filter === "All"
    ? skills
    : skills.filter(s => s.category === filter);

  return (
    <motion.div 
      id="skills"
      ref={containerRef}
      className="w-full min-h-screen bg-black text-white overflow-hidden px-4 py-16 sm:py-20 relative"
      style={{ perspective: 1000 }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Parallax Glow */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.15),transparent)] blur-3xl pointer-events-none"
        style={{ x: parallaxX }}
      />

      {/* Animated Background Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          className="absolute top-20 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        />
      </div>

      {/* Section Title */}
      <motion.div 
        className="text-center mb-8 sm:mb-12 relative z-10"
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
          My Skills
        </h2>
        <p className="text-cyan-200/80 mt-2 text-sm sm:text-base">Interactive. Fast. Modern.</p>
      </motion.div>

      {/* Category Filters */}
      <motion.div 
        className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8 sm:mb-10 relative z-10 px-2"
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {["All", ...Object.keys(skillCategories)].map((cat, idx) => (
          <motion.button
            key={cat}
            onClick={() => setFilter(cat)}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + idx * 0.1, type: "spring" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 sm:px-6 py-2 rounded-full border transition-all duration-300 text-sm sm:text-base ${
              filter === cat 
                ? "bg-cyan-400 text-black border-cyan-400 shadow-lg shadow-cyan-400/50" 
                : "border-cyan-400/40 text-cyan-200 hover:border-cyan-400 hover:bg-cyan-400/10"
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </motion.div>

      {/* Skills Carousel Container */}
      <div className="relative overflow-hidden py-8">
        {/* Scroll Snap + Drag */}
        <motion.div
          drag="x"
          dragConstraints={{ left: -300, right: 300 }}
          dragElastic={0.1}
          className="flex gap-6 sm:gap-8 md:gap-10"
          ref={loopRef}
          style={{ x }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {[...filteredSkills, ...filteredSkills, ...filteredSkills].map((skill, i) => (
            <SkillCard key={`${skill.name}-${i}`} skill={skill} index={i} />
          ))}
        </motion.div>

        {/* Fade Edges - Enhanced */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-black via-black/80 to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-black via-black/80 to-transparent pointer-events-none z-10" />
      </div>

      {/* Instruction Text */}
      <motion.p
        className="text-center text-cyan-400/60 text-xs sm:text-sm mt-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1 }}
      >
        ← Drag or scroll to explore →
      </motion.p>
    </motion.div>
  );
}

function SkillCard({ skill, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="snap-center flex flex-col items-center gap-3 sm:gap-4 min-w-[140px] sm:min-w-[160px] md:min-w-[180px] group cursor-pointer relative"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.1,
        rotateY: 10,
        rotateX: 8,
        zIndex: 10
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Glow Trail */}
      <motion.div 
        className="absolute -inset-4 rounded-full bg-gradient-to-r from-cyan-400/30 via-blue-400/30 to-purple-400/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        animate={isHovered ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {/* Card Container with enhanced mobile size */}
      <motion.div
        className="
          w-28 h-28 
          sm:w-32 sm:h-32 
          md:w-36 md:h-36 
          rounded-2xl sm:rounded-3xl 
          bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10
          border border-cyan-400/40 
          backdrop-blur-xl 
          flex items-center justify-center 
          shadow-[0_0_30px_rgba(0,255,255,0.2)]
          group-hover:shadow-[0_0_50px_rgba(0,255,255,0.4)]
          group-hover:border-cyan-400/80
          transition-all duration-300
          relative
          overflow-hidden
        "
      >
        {/* Animated Background Gradient */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-cyan-400/0 via-blue-400/0 to-purple-400/0 group-hover:from-cyan-400/20 group-hover:via-blue-400/20 group-hover:to-purple-400/20 transition-all duration-500"
        />

        {/* Icon - Enhanced mobile size */}
        <motion.img 
          src={skill.logo} 
          alt={skill.name}
          className="
            w-16 h-16 
            sm:w-20 sm:h-20 
            md:w-24 md:h-24
            object-contain 
            relative z-10
            drop-shadow-[0_0_15px_rgba(0,255,255,0.3)]
          "
          animate={isHovered ? { 
            rotateY: [0, 360],
            scale: [1, 1.1, 1]
          } : {}}
          transition={{ duration: 0.6 }}
        />

        {/* Shine Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"
          initial={{ x: "-100%", y: "-100%" }}
          whileHover={{ x: "100%", y: "100%" }}
          transition={{ duration: 0.6 }}
        />
      </motion.div>

      {/* Skill Name */}
      <motion.p 
        className="
          text-base sm:text-lg 
          font-semibold 
          text-cyan-200 
          group-hover:text-cyan-400 
          transition-colors duration-300
          text-center
          relative z-10
        "
        animate={isHovered ? { y: [0, -5, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        {skill.name}
      </motion.p>

      {/* Category Badge */}
      <motion.span
        className="
          absolute -top-2 -right-2 
          px-2 py-1 
          bg-purple-500/80 
          text-white 
          text-[10px] 
          rounded-full 
          opacity-0 
          group-hover:opacity-100
          transition-opacity duration-300
          backdrop-blur-sm
          z-20
        "
        initial={{ scale: 0 }}
        whileHover={{ scale: 1 }}
      >
        {skill.category}
      </motion.span>
    </motion.div>
  );
}