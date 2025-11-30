import { AnimatePresence, motion } from "framer-motion";
import React, { useMemo, useState, useEffect } from "react";
import logo from "../assets/logo.png";

const IntroAnimation = ({ onFinish }) => {
  const greeting = useMemo(
    () => [
      "Hello",
      "नमस्ते",
      "Hola",
      "Bonjour",
      "Ciao",
      "Olá",
      "Здравствуйте",
      "Merhaba",
      "Γειά",
      "Hej",
      "Hallo",
      "Salam",
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    if (index < greeting.length - 1) {
      const id = setInterval(() => setIndex((i) => i + 1), 160);
      return () => clearInterval(id);
    } else {
      const logoTimer = setTimeout(() => setShowLogo(true), 900);
      const exitTimer = setTimeout(() => setVisible(false), 2600);

      return () => {
        clearTimeout(logoTimer);
        clearTimeout(exitTimer);
      };
    }
  }, [index, greeting.length]);

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center
          bg-black text-white overflow-hidden px-4"
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.3 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        >
          {/* Greeting Animation */}
          {!showLogo && (
            <motion.h1
              key={index}
              className="
                text-4xl sm:text-5xl md:text-7xl font-extrabold text-center
                bg-gradient-to-r from-[#1cd8d2] via-[#00f5ff] to-[#007bff]
                bg-clip-text text-transparent
                drop-shadow-[0_0_20px_rgba(0,255,255,0.3)]
              "
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: [1, 1.06, 1],
              }}
              exit={{ opacity: 0, y: -10 }}
              transition={{
                duration: 0.25,
                ease: "easeOut",
                scale: {
                  repeat: Infinity,
                  duration: 1.2,
                  ease: "easeInOut",
                },
              }}
            >
              {greeting[index]}
            </motion.h1>
          )}

          {/* Logo + Name Reveal */}
          {showLogo && (
            <motion.div
              className="flex flex-col items-center gap-2 sm:gap-3 mt-2"
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: [0, 3, -3, 0],
              }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              {/* Responsive image */}
              <img
                src={logo}
                alt="Logo"
                className="
                  w-28 sm:w-36 md:w-52 
                  drop-shadow-[0_0_25px_rgba(0,255,255,0.5)]
                "
              />

              {/* Name */}
              <motion.h2
                className="
                  text-2xl sm:text-3xl md:text-4xl font-bold text-center
                  bg-gradient-to-r from-[#00eaff] to-[#007bff]
                  bg-clip-text text-transparent
                  drop-shadow-[0_0_15px_rgba(0,200,255,0.4)]
                "
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                Dipak Kore
              </motion.h2>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroAnimation;
