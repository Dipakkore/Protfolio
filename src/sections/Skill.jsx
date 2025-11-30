import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";

// Skill Data with logos
const skills = [
  // { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  // { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  // { name: "Angular", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angular/angular-original.svg" },
  // { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  // { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  // { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "FastAPI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
];

export default function HorizontalSkillsScroll() {
  const loopRef = useRef();

  // Auto-scroll Infinite Loop
  useEffect(() => {
    let x = 0;
    const speed = 1; // Adjust speed as needed
    const animate = () => {
      x -= speed;
      if (loopRef.current) {
        loopRef.current.style.transform = `translateX(${x}px)`;
        if (Math.abs(x) >= loopRef.current.scrollWidth / 2) {
          x = 0;
        }
      }
      requestAnimationFrame(animate);
    };
    animate();
  }, []);

  return (
    <div id="skills" className="w-full min-h-screen bg-gradient-to-br from-slate-950 via-teal-950 to-slate-950 text-white flex flex-col items-center justify-center overflow-hidden relative py-20">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16 z-10"
      >
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 text-cyan-400">
          My Skills
        </h1>
        <p className="text-lg md:text-xl text-cyan-200/80">
          Modern Applications | Modern Technologies
        </p>
      </motion.div>

      {/* Infinite Scroll Container */}
      <div className="relative w-full overflow-hidden">
        <div className="flex gap-16 py-8" ref={loopRef}>
          {/* Duplicate skills array for seamless loop */}
          {[...skills, ...skills].map((skill, index) => (
            <SkillCard key={index} skill={skill} />
          ))}
        </div>
      </div>

      {/* Gradient Overlays for fade effect */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-950 to-transparent pointer-events-none z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-950 to-transparent pointer-events-none z-10"></div>
    </div>
  );
}

// Skill Card Component
function SkillCard({ skill }) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-w-[140px] group cursor-pointer"
      whileHover={{ scale: 1.1, y: -10 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Logo Container */}
      <motion.div
        className="relative w-24 h-24 md:w-28 md:h-28 mb-4 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-teal-500/20 border border-cyan-400/30 flex items-center justify-center backdrop-blur-sm overflow-hidden"
        whileHover={{
          boxShadow: "0 0 30px rgba(0, 255, 255, 0.5)",
          borderColor: "rgba(0, 255, 255, 0.6)",
        }}
      >
        {/* Animated gradient background on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-cyan-400/0 to-teal-400/0"
          whileHover={{
            background: [
              "linear-gradient(135deg, rgba(0,255,255,0.1) 0%, rgba(0,128,128,0.1) 100%)",
              "linear-gradient(135deg, rgba(0,128,128,0.1) 0%, rgba(0,255,255,0.1) 100%)",
            ],
          }}
          transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
        />

        {/* Logo Image */}
        <motion.img
          src={skill.logo}
          alt={skill.name}
          className="w-14 h-14 md:w-16 md:h-16 object-contain z-10 filter drop-shadow-lg"
          whileHover={{ rotate: [0, -5, 5, -5, 0] }}
          transition={{ duration: 0.5 }}
        />

        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl bg-cyan-400/0"
          whileHover={{
            background: "radial-gradient(circle, rgba(0,255,255,0.2) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* Skill Name */}
      <motion.div
        className="text-base md:text-lg font-semibold text-cyan-100 text-center px-2"
        initial={{ opacity: 0.8 }}
        whileHover={{ opacity: 1, color: "#00ffff" }}
      >
        {skill.name}
      </motion.div>

      {/* Underline animation on hover */}
      <motion.div
        className="h-0.5 w-0 bg-gradient-to-r from-cyan-400 to-teal-400 mt-2"
        whileHover={{ width: "100%" }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}