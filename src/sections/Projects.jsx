import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from "framer-motion";

import {
  FaArrowLeft,
  FaArrowRight,
  FaReact,
  FaNodeJs,
  FaDatabase,
} from "react-icons/fa";
import { SiExpress, SiMongodb, SiTailwindcss } from "react-icons/si";
import weather from "../assets/Weather1.JPEG";


const AUTO_DELAY = 7000;

export default function Projects() {
  const projects = useMemo(
    () => [
      {
        title: "Weather App",
        desc: "Live weather app with dynamic UI and public API integration.",
        link: "https://weather-app-0111.netlify.app/",
        image: weather,
        stack: [
          { icon: FaReact, name: "React" },
          { icon: SiTailwindcss, name: "Tailwind" },
          { name: "API" },
        ],
      },
      {
        title: "Hotel Listing",
        desc: "MERN-based hotel booking app with authentication & cloud image hosting.",
        link: "https://hotel-listing-ffg4.onrender.com/listings",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
        stack: [
          { icon: SiMongodb, name: "MongoDB" },
          { icon: SiExpress, name: "Express" },
          { icon: FaReact, name: "React" },
          { icon: FaNodeJs, name: "Node.js" },
        ],
      },
      {
        title: "DeepCoder",
        desc: "Food ordering experiment with smooth UX and API-ready architecture.",
        link: "",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=80",
        stack: [
          { icon: FaReact, name: "React" },
          { icon: FaNodeJs, name: "Node.js" },
          { icon: FaDatabase, name: "DB" },
        ],
      },
    ],
    []
  );

  const [i, setIndex] = useState(0);
  const direction = useRef(0);
  const containerRef = useRef(null);

  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const tiltX = useSpring(mvX, { stiffness: 200, damping: 20 });
  const tiltY = useSpring(mvY, { stiffness: 200, damping: 20 });

  // Parallax scroll effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const paginate = useCallback(
    (dir) => {
      direction.current = dir;
      setIndex((prev) => (prev + dir + projects.length) % projects.length);
    },
    [projects.length]
  );

  /* Auto slide */
  useEffect(() => {
    const t = setTimeout(() => paginate(1), AUTO_DELAY);
    return () => clearTimeout(t);
  }, [i, paginate]);

  // Smooth scroll navigation with keyboard
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") paginate(-1);
      if (e.key === "ArrowRight") paginate(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [paginate]);

  const swipeThreshold = 12000;

  const variants = {
    enter: (d) => ({
      x: d > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
      rotateY: d > 0 ? 45 : -45,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
    },
    exit: (d) => ({
      x: d < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
      rotateY: d < 0 ? 45 : -45,
    }),
  };

  const current = projects[i];

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative w-full min-h-screen bg-black text-white px-4 sm:px-6 py-16 overflow-hidden"
    >
      {/* Animated Background Gradient */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y }}
      >
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </motion.div>

      <motion.h2 
        className="text-center text-4xl md:text-5xl font-bold text-[#1cd8d2] mb-10"
        style={{ opacity }}
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
         My Projects
      </motion.h2>

      {/* Main Slider Container */}
      <div className="relative flex justify-center items-center min-h-[600px]">
        
        {/* Animated Project Card */}
        <AnimatePresence initial={false} custom={direction.current} mode="wait">
          <motion.div
            key={current.title}
            custom={direction.current}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ 
              duration: 0.7,
              type: "spring",
              stiffness: 100,
              damping: 20
            }}
            drag="x"
            dragElastic={0.2}
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = Math.abs(offset.x) * velocity.x;
              if (swipe < -swipeThreshold) paginate(1);
              else if (swipe > swipeThreshold) paginate(-1);
            }}
            whileHover={{ scale: 1.02 }}
            className="
              w-full max-w-4xl 
              bg-gradient-to-br from-white/10 to-white/5
              backdrop-blur-xl
              rounded-3xl overflow-hidden 
              border border-white/20 shadow-2xl
              cursor-grab active:cursor-grabbing
            "
            style={{
              transformStyle: "preserve-3d",
              perspective: 1000,
            }}
          >
            {/* 3D Tilt Image with Glow Effect */}
            <motion.div
              className="className= relative w-full h-[190px] sm:h-[250px] overflow-hidden"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                mvX.set(((e.clientX - (r.left + r.width / 2)) / r.width) * 20);
                mvY.set(((e.clientY - (r.top + r.height / 2)) / r.height) * -20);
              }}
              onMouseLeave={() => {
                mvX.set(0);
                mvY.set(0);
              }}
            >
              {/* Image Glow Effect */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-[#1cd8d2]/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 z-10"
              />
              
              <motion.img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover select-none"
                style={{
                  rotateY: tiltX,
                  rotateX: tiltY,
                }}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.7 }}
              />

              {/* Floating Badge */}
              <motion.div
                className="absolute top-4 right-4 bg-[#1cd8d2] text-black px-4 py-2 rounded-full font-bold text-sm shadow-lg"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Featured
              </motion.div>
            </motion.div>

            {/* Content with Stagger Animation */}
            <motion.div 
              className="px-6 sm:px-10 py-6 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <motion.h3 
                className="text-3xl sm:text-4xl font-bold mb-3 bg-gradient-to-r from-[#1cd8d2] to-[#4c6fff] bg-clip-text text-transparent"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {current.title}
              </motion.h3>
              
              <motion.p 
                className="text-gray-300 max-w-xl mx-auto mb-6 text-base sm:text-lg"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {current.desc}
              </motion.p>

              {/* Tech Stack Pills with Stagger */}
              <motion.div 
                className="flex flex-wrap justify-center gap-2 mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {current.stack.map((s, k) => (
                  <motion.span
                    key={k}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ 
                      delay: 0.5 + k * 0.1,
                      type: "spring",
                      stiffness: 200
                    }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="
                      inline-flex items-center gap-2 
                      px-4 py-2 border border-white/30 rounded-full 
                      text-xs sm:text-sm bg-white/10
                      hover:bg-white/20 hover:border-[#1cd8d2]
                      transition-all duration-300
                    "
                  >
                    {s.icon && <s.icon className="text-[#1cd8d2]" size={16} />}
                    {s.name}
                  </motion.span>
                ))}
              </motion.div>

              <motion.a
                href={current.link}
                target="_blank"
                rel="noreferrer"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.7, type: "spring" }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(28, 216, 210, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="
                  inline-block bg-gradient-to-r from-[#1cd8d2] to-[#13b3b5]
                  px-8 py-3 rounded-xl 
                  text-black font-bold 
                  transition-all duration-300
                  shadow-lg hover:shadow-2xl
                "
              >
                View Project →
              </motion.a>
            </motion.div>

            {/* Auto Progress Bar */}
            <div className="w-full h-1.5 bg-white/10 overflow-hidden">
              <motion.div
                key={i}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{
                  duration: AUTO_DELAY / 1000,
                  ease: "linear",
                }}
                className="h-full bg-gradient-to-r from-[#1cd8d2] via-[#4c6fff] to-[#ff4cff]"
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Left Arrow with Enhanced Animation */}
        <motion.button
          onClick={() => paginate(-1)}
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.1, x: -5 }}
          whileTap={{ scale: 0.9 }}
          className="
            absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-20 hidden sm:flex
            p-3 sm:p-4 rounded-full 
            bg-white/10 backdrop-blur-md
            border border-white/20
            hover:bg-[#1cd8d2] hover:border-[#1cd8d2]
            hover:text-black 
            transition-all duration-300
            shadow-lg hover:shadow-2xl
          "
        >
          <FaArrowLeft size={20} />
        </motion.button>

        {/* Right Arrow with Enhanced Animation */}
        <motion.button
          onClick={() => paginate(1)}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.1, x: 5 }}
          whileTap={{ scale: 0.9 }}
          className="
            absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-20 hidden sm:flex
            p-3 sm:p-4 rounded-full 
            bg-white/10 backdrop-blur-md
            border border-white/20
            hover:bg-[#1cd8d2] hover:border-[#1cd8d2]
            hover:text-black 
            transition-all duration-300
            shadow-lg hover:shadow-2xl
          "
        >
          <FaArrowRight size={20} />
        </motion.button>
      </div>

      {/* Animated Dots Indicator */}
      <motion.div 
        className="flex justify-center gap-3 mt-8"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {projects.map((_, k) => (
          <motion.button
            key={k}
            onClick={() => {
              direction.current = k > i ? 1 : -1;
              setIndex(k);
            }}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
            className={`
              w-3 h-3 rounded-full transition-all duration-300
              ${i === k 
                ? "bg-[#1cd8d2] w-8 shadow-lg shadow-[#1cd8d2]/50" 
                : "bg-gray-600 hover:bg-gray-400"
              }
            `}
          />
        ))}
      </motion.div>

      {/* Keyboard Hint */}
      <motion.p
        className="text-center text-gray-500 text-sm mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Use arrow keys ← → or swipe to navigate
      </motion.p>
    </section>
  );
}