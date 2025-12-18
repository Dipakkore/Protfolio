import React, { useState } from "react";
import { Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { FaInstagram, FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";

const socials = [
  { name: "Instagram", icon: FaInstagram, link: "https://www.instagram.com/deepak_kore.102/" },
  { name: "WhatsApp", icon: FaWhatsapp, link: "https://wa.me/7447862816" },
  { name: "LinkedIn", icon: FaLinkedin, link: "https://www.linkedin.com/in/dipak-kore-4994a8248/" },
  { name: "GitHub", icon: FaGithub, link: "https://github.com/Dipakkore" },
];

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(`Subscribed with ${email}`);
    setEmail("");
  };

  return (
    <footer className="bg-black text-white px-6 py-16 overflow-x-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 md:gap-14">

        {/* LOGO & ABOUT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center sm:text-left"
        >
          <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Dipak Kore
          </h2>
          <p className="mt-4 text-gray-400 leading-relaxed text-sm sm:text-base">
            MERN Developer | React & Node.js | Building modern web applications
            with clean UI & smooth animations.
          </p>

          {/* Contact */}
          <div className="mt-6 space-y-3 text-sm sm:text-base">
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <Mail className="text-indigo-400" size={18} />
              <span>dipakkorek@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <Phone className="text-indigo-400" size={18} />
              <span>+91 7447862816</span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center sm:justify-start gap-4 mt-6">
            {socials.map((social, i) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-zinc-800 rounded-full text-lg cursor-pointer"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "loop",
                    delay: i * 0.2,
                  }}
                >
                  <Icon className="hover:text-indigo-400 transition-colors" />
                </motion.a>
              );
            })}
          </div>
        </motion.div>

        {/* QUICK LINKS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center sm:text-left"
        >
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-gray-400 text-sm sm:text-base">
            <li><a href="#home" className="hover:text-indigo-400 transition">Home</a></li>
            <li><a href="#about" className="hover:text-indigo-400 transition">About</a></li>
            <li><a href="#projects" className="hover:text-indigo-400 transition">Projects</a></li>
            <li><a href="#contact" className="hover:text-indigo-400 transition">Contact</a></li>
          </ul>
        </motion.div>

        {/* NEWSLETTER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center sm:text-left"
        >
          <h3 className="text-xl font-semibold mb-4">Subscribe</h3>
          <p className="text-gray-400 mb-4 text-sm sm:text-base">
            Get the latest updates and projects directly in your inbox.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col gap-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="p-4 rounded-xl bg-zinc-800 border border-zinc-700 text-white 
              focus:border-indigo-500 outline-none text-sm sm:text-base w-full"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition font-semibold text-sm sm:text-base"
            >
              Subscribe
            </button>
          </form>
        </motion.div>
      </div>

      {/* COPYRIGHT */}
      <div className="mt-12 text-center text-gray-500 text-xs sm:text-sm border-t border-zinc-700 pt-6">
        © 2025 Dipak Kore. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
