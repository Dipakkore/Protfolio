import React from "react";
import { motion } from "framer-motion";
import m1 from "../assets/m1.PNG";
import durgesh1 from "../assets/durgesh1.JPG";
import pankaj1 from "../assets/pankaj.jpg";
import saniya from "../assets/saniya2.JPG";
import nutan from "../assets/nutan.JPG";
import valmik from "../assets/valmik.png";
import tejas from "../assets/teju1.JPG";
const testimonials = [
  {
    name: "Valmik Kannor",
    role: "Software Engineer | HCL Technologies",
    review:
      "Dipak is a visionary developer with exceptional attention to detail. His creativity and technical skills made our project a massive success.",
    image: valmik,
  },
  {
    name: "Durgesh Amrutkar",
    role: "UI/UX Designer | PixelWorks",
    review:
      "Working with Dipak was an absolute pleasure. He blends design and development seamlessly and delivers outstanding results.",
    image: durgesh1,
  },
  {
    name: "Tejas Ahire",
    role: "Tech Manager | CodeEmpire",
    review:
      "From concept to execution, Dipak handled everything flawlessly. His innovation and work ethic truly stand out.",
    image: tejas,
  },
  {
    name: "Pankaj Ahire",
    role: "Backend Developer",
    review:
      "Dipak is highly skilled in building scalable, secure, and optimized backend systems. A reliable and talented developer.",
    image: pankaj1,
  },
  {
    name: "Saniya Tamboli",
    role: "Software Developer",
    review:
      "Dipak consistently delivers clean, efficient code and scalable solutions. His problem-solving ability is impressive.",
    image: saniya,
  },
  {
    name: "Nutan Patil",
    role: "React Developer",
    review:
      "Dipak has a strong command of React and frontend architecture. His components are clean, reusable, and well-structured.",
    image: nutan,
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="
        relative min-h-screen bg-black text-white 
        flex flex-col items-center 
        px-4 sm:px-6 py-20 
        overflow-x-hidden    /* FIX 1: Prevent horizontal scroll */
      "
    >
      {/* Heading */}
      <motion.h2
        className="text-3xl sm:text-4xl font-bold mb-12 text-center tracking-wide"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        What People Say About Me
      </motion.h2>

      {/* Cards */}
      <div
        className="
          w-full max-w-6xl 
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 
          gap-6 sm:gap-10
          overflow-visible    /* FIX 2: Prevent clipping of hover 3D */
        "
      >
        {testimonials.map((t, index) => (
          <motion.div
            key={index}
            className="
              bg-zinc-900 p-6 sm:p-8 rounded-2xl shadow-xl 
              border border-zinc-800 
              hover:border-indigo-500 
              transition-all duration-300 
              cursor-pointer w-full
            "
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.12 }}
            whileHover={{
              scale: 1.03,
              rotateX: 5,
              rotateY: 5,
            }}
          >
            {/* Profile */}
            <div className="flex items-center gap-4 mb-6">
              <img
                src={t.image}
                alt={t.name}
                className="
                  w-14 h-14 sm:w-16 sm:h-16 
                  rounded-full object-cover 
                  border border-zinc-700
                "
              />
              <div>
                <h3 className="text-lg sm:text-xl font-semibold">{t.name}</h3>
                <p className="text-sm text-gray-400">{t.role}</p>
              </div>
            </div>

            {/* Review */}
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              {t.review}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
