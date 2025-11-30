import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";

const OverlayMenu = ({ isOpen, onClose }) => {
  const menuItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Testimonials", id: "testimonials" },
    { label: "Contact", id: "contact" },
  ];

  const handleScroll = (id) => {
    onClose();
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 bg-black bg-opacity-80 flex items-center justify-center"
          style={{ perspective: "1200px" }} // 3D DEPTH
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* 3D Expanding Circle Background */}
          <motion.div
            className="absolute inset-0 bg-black bg-opacity-80"
            initial={{ scale: 0, rotateX: -45, opacity: 0 }}
            animate={{ scale: 1, rotateX: 0, opacity: 1 }}
            exit={{ scale: 0, rotateX: 45, opacity: 0 }}
            transition={{
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1], // smooth cubic bezier
            }}
            style={{
              transformOrigin: "center",
              backdropFilter: "blur(8px)",
            }}
          />

          {/* Close Button */}
          <motion.button
            className="absolute top-6 right-6 text-white text-3xl z-50"
            onClick={onClose}
            whileHover={{ scale: 1.2, rotate: 90 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <FiX />
          </motion.button>

          {/* Menu Items */}
          <ul className="space-y-8 text-center z-50">
            {menuItems.map((item, index) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 40, rotateX: -90 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -40, rotateX: 90 }}
                transition={{
                  duration: 0.6,
                  delay: 0.25 + index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <motion.button
                  onClick={() => handleScroll(item.id)}
                  className="text-4xl font-semibold text-white"
                  whileHover={{
                    scale: 1.15,
                    rotateX: 10,
                    rotateY: -10,
                    textShadow: "0 0 20px rgba(255, 0, 90, 0.8)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 10,
                  }}
                >
                  {item.label}
                </motion.button>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OverlayMenu;
