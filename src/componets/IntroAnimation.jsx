import { AnimatePresence, motion } from "framer-motion";
import React, { useMemo, useState, useEffect } from "react";
import logo from "../assets/logo.png";

const IntroAnimation = ({ onFinish }) => {
  const greetings = useMemo(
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
    if (index < greetings.length - 1) {
      const id = setInterval(() => setIndex((i) => i + 1), 160);
      return () => clearInterval(id);
    } else {
      const logoTimer = setTimeout(() => setShowLogo(true), 900);

      const exitTimer = setTimeout(() => {
        setVisible(false);
        if (onFinish) onFinish(); // 👈 important fix
      }, 2600);

      return () => {
        clearTimeout(logoTimer);
        clearTimeout(exitTimer);
      };
    }
  }, [index, greetings.length, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center
          bg-black text-white overflow-hidden px-4"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.2 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          {!showLogo && (
            <motion.h1
              key={index}
              className="
                text-4xl sm:text-6xl md:text-7xl font-extrabold text-center
                bg-gradient-to-r from-[#1cd8d2] via-[#00f5ff] to-[#007bff]
                bg-clip-text text-transparent
              "
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {greetings[index]}
            </motion.h1>
          )}

          {showLogo && (
            <motion.div
              className="flex flex-col items-center gap-2 mt-4"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
            >
              <img
                src={logo}
                alt="Logo"
                className="w-28 sm:w-36 md:w-52 drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]"
              />

              <motion.h2
                className="
                  text-2xl sm:text-3xl md:text-4xl font-bold text-center
                  bg-gradient-to-r from-[#00eaff] to-[#007bff]
                  bg-clip-text text-transparent
                "
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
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
