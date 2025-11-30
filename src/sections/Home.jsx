import React, { useMemo, useState, useEffect } from "react";
import ParticlesBackground from "../componets/ParticlesBackground";
import { motion } from "framer-motion";
import { FaInstagram, FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";
import avator from "../assets/avator.png";

const socials = [
  { name: "Instagram", icon: FaInstagram, link: "https://www.instagram.com/deepak_kore.102/" },
  { name: "WhatsApp", icon: FaWhatsapp, link: "https://wa.me/7447862816" },
  { name: "LinkedIn", icon: FaLinkedin, link: "https://www.linkedin.com/in/dipak-kore-4994a8248/" },
  { name: "GitHub", icon: FaGithub, link: "https://github.com/Dipakkore" },
];

const Home = () => {
  const roles = useMemo(
    () => [
      "MERN Stack Developer",
      "Web Developer",
      "Backend Developer",
      "Frontend Developer",
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];

    const timeout = setTimeout(
      () => {
        if (!deleting && subIndex < current.length) {
          setSubIndex((v) => v + 1);
        } else if (!deleting && subIndex === current.length) {
          setTimeout(() => setDeleting(true), 1200);
        } else if (deleting && subIndex > 0) {
          setSubIndex((v) => v - 1);
        } else if (deleting && subIndex === 0) {
          setDeleting(false);
          setIndex((p) => (p + 1) % roles.length);
        }
      },
      deleting ? 40 : 60
    );

    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting, roles]);

  return (
    <section id="home" className="w-full h-screen relative bg-black overflow-hidden">
      <ParticlesBackground />

      {/* Gradient Background Lights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-20 w-[60vw] h-[60vw] bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[100px]"></div>
        <div className="absolute -bottom-20 -right-20 w-[60vw] h-[60vw] bg-gradient-to-r from-[#330aa3] via-[#0000bf] to-[#1cd8d2] opacity-20 blur-[120px]"></div>
      </div>

      {/* Main Layout */}
      <div className="
        relative z-10 
        h-full w-full 
        max-w-7xl mx-auto 
        px-6 
        grid grid-cols-1 lg:grid-cols-2 
        gap-8 
        pt-24 lg:pt-10 lg:pl-30
      ">
        
        {/* LEFT — TEXT */}
        <div className="flex flex-col justify-center text-center lg:text-left">

          {/* Typing Animation */}
          <motion.div
            className="mb-3 text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-wide min-h-[1.6em]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span>{roles[index].substring(0, subIndex)}</span>
            <span className="inline-block w-[2px] ml-1 bg-[#1cd8d2] animate-pulse"></span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Hello I'm<br />
            <span className="text-[#1cd8d2] drop-shadow-lg">Dipak Kore</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="mt-5 text-base sm:text-lg md:text-xl text-gray-300 max-w-xl mx-auto lg:mx-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            I create fast, interactive, and modern applications using the MERN Stack.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-6 flex flex-col sm:flex-row items-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <a
              href="#projects"
              className="px-7 py-3 rounded-xl bg-[#1cd8d2] text-black font-semibold hover:bg-[#13b3b5] transition duration-300"
            >
              View My Work
            </a>

            <a
              href="/Resume.pdf"
              download="DipakKore-Resume.pdf"
              target="_blank"
              className="px-7 py-3 rounded-xl border border-[#1cd8d2] text-[#1cd8d2] font-semibold hover:bg-[#1cd8d2] hover:text-black transition duration-300"
            >
              My Resume
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            className="mt-6 flex justify-center lg:justify-start gap-4 text-white text-2xl"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            {socials.map((item, idx) => (
              <a
                key={idx}
                href={item.link}
                target="_blank"
                className="p-3 rounded-full bg-white/5 backdrop-blur-md hover:text-[#1cd8d2] hover:bg-white/10 transition"
              >
                <item.icon />
              </a>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — AVATAR */}
        <div className="relative hidden lg:flex items-center justify-center pr-10">
          
          {/* Soft Glow */}
          <motion.div
            className="absolute rounded-full blur-3xl opacity-60"
            style={{
              right: "50px",
              width: "420px",
              height: "420px",
              background:
                "radial-gradient(circle, rgba(28,216,210,0.9), rgba(0,0,0,0.1))",
            }}
            animate={{ scale: [1, 1.06, 1], opacity: [0.5, 0.75, 0.5] }}
            transition={{ duration: 6, repeat: Infinity }}
          />

          {/* Avatar Container */}
          <motion.div
            whileHover={{ rotateX: 10, rotateY: -10, scale: 1.04 }}
            transition={{ type: "spring", stiffness: 140, damping: 10 }}
            className="relative"
          >
            <motion.img
              src={avator}
              alt="Dipak Kore"
              className="rounded-3xl select-none pointer-events-none"
              style={{
                width: "min(40vw, 650px)",
                maxHeight: "85vh",
              }}
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home;
