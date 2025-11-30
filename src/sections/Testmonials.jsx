import React from "react";
import { motion } from "framer-motion";
import m1 from "../assets/m1.PNG";
import durgesh1 from "../assets/durgesh1.JPG";
import pankaj1 from "../assets/pankaj.jpg";
import valmik from "../assets/valmik.png";

const testimonials = [
  {
    name: "Valmik Kannor",
    role: "Software Engineer at HCL Technologies",
    review:
      "Dipak is a visionary developer. His attention to detail and creativity blew us away. Our project was a massive success because of him.",
    image: valmik,
  },
  {
    name: "Durgesh Amrutkar",
    role: "UI/UX Designer at PixelWorks",
    review:
      "Working with  was an absolute pleasure. He brings design and code together like magic. Highly recommend him!",
    image: durgesh1,
  },
  {
    name: "Tejas Ahire",
    role: "Tech Manager at CodeEmpire",
    review:
      "From concept to execution, Deepak handled everything flawlessly. His work ethic and innovation are unmatched.",
    image: m1,
  },
  {
    name: "Pankaj Ahire",
    role: "Backend developer",
    review:
      "A highly skilled backend developer experienced in building scalable, secure, and optimized server-side applications. Strong expertise in API development, database architecture, and cloud deployment with a focus on clean code, automation, and system performance",
    image: pankaj1,
  },
];

const Testmonials = () => {
  return (
    <section
      id="testmonials"
      className="relative min-h-screen bg-black text-white flex flex-col items-center px-4 py-20"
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
      <div id="testimonials" className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 sm:gap-10">
        {testimonials.map((t, index) => (
          <motion.div
            key={index}
            className="bg-zinc-900 p-6 sm:p-8 rounded-2xl shadow-xl 
            border border-zinc-800 hover:border-indigo-500 transition-all duration-300 
            cursor-pointer mx-auto w-full"
            initial={{ opacity: 0, scale: 0.85 }}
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
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border border-zinc-700"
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

export default Testmonials;
