import React from "react";
import { motion } from "framer-motion";
import dipak from "../assets/dipak.jpg";

export default function DeveloperHeroSection() {
  return (
    <div
      id="about"   // ⭐ ADD THIS FOR SMOOTH SCROLL
      className="w-full min-h-screen bg-black text-white px-4 md:px-8 py-12 relative"
    >
      <div className="max-w-6xl mx-auto">

        {/* HERO SECTION */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 mb-16">

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-shrink-0"
          >
            <div className="w-36 h-48 md:w-40 md:h-52 rounded-3xl overflow-hidden bg-gradient-to-br from-cyan-400 to-teal-400 p-1">
              <div className="w-full h-full rounded-3xl overflow-hidden">
                <img src={dipak} alt="Profile" className="w-full h-full object-cover" />
              </div>
            </div>
          </motion.div>

          {/* HERO TEXT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 text-center lg:text-left"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cyan-400 mb-2">
              Dipak Kore
            </h1>

            <h2 className="text-lg md:text-xl text-white/90 mb-4 font-medium">
              Full Stack Developer
            </h2>

            <p className="text-sm md:text-base text-white/80 leading-relaxed mb-6">
              Hi, I’m Dipak Kore, a Full-Stack MERN Developer with 6+ Month of experience building 
              fast, scalable, and user-friendly digital products. I specialize in creating modern 
              web applications that blend clean UI, strong backend architecture, and smooth user experiences.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-6">
              <motion.div whileHover={{ scale: 1.05, y: -5 }} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-3">
                <div className="text-xs text-white/60 mb-1">Experience</div>
                <div className="text-lg font-bold text-white">6+ Months</div>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05, y: -5 }} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-3">
                <div className="text-xs text-white/60 mb-1">Specialty</div>
                <div className="text-lg font-bold text-white">Full Stack</div>
              </motion.div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2.5 bg-white text-black font-semibold rounded-full hover:bg-cyan-400 transition-colors text-sm"
              >
                View Projects
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2.5 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-full hover:bg-white/20 transition-colors text-sm"
              >
                Get in Touch
              </motion.button>
            </div>

          </motion.div>

        </div>

        {/* ABOUT ME */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center lg:text-left"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">About Me</h2>

          <div className="space-y-3 text-white/70 text-sm md:text-base leading-relaxed">
            <p>
              I'm a Software Developer and Web Developer. I love building fast, reliable digital
              experiences and sharing coding insights on Instagram and YouTube.
            </p>
            <p>
              I’m passionate about turning ideas into real products that help people.
            </p>
          </div>
        </motion.div>

      </div>

      {/* BACKGROUND EFFECTS */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.03, 0.06, 0.03] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.03, 0.06, 0.03] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-teal-500 rounded-full blur-3xl"
        />
      </div>

    </div>
  );
}
