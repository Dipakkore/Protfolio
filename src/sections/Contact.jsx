import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailError, setEmailError] = useState(false);

  // Typing Effect
  const fullText = "Contact Me";
  const [typedText, setTypedText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText((prev) => prev + fullText[index]);
        setIndex(index + 1);
      }, 120);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  // Email Validation
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

    if (e.target.name === "email") {
      setEmailError(!validateEmail(e.target.value));
    }
  };

  const postData = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      access_key: "cc550a98-d5dc-4b8c-995f-1f2a98c8a071",
      ...formData
    }),
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (emailError) return;

    setIsSubmitting(true);
    setStatus("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", postData);
      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* SUCCESS POPUP */}
      <AnimatePresence>
        {status === "success" && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-zinc-900 rounded-2xl p-8 text-center border border-zinc-700 shadow-xl"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
            >
              <CheckCircle className="text-green-400 mx-auto mb-4" size={48} />
              <h3 className="text-xl font-semibold">Message Sent!</h3>
              <p className="text-gray-400 mt-2">
                I will get back to you as soon as possible.
              </p>

              <button
                onClick={() => setStatus("")}
                className="mt-6 px-6 py-2 bg-indigo-600 rounded-xl hover:bg-indigo-700 transition text-white"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN CONTACT SECTION */}
      <section id="contact" className="min-h-screen bg-black text-white px-6 py-20 flex flex-col items-center">

        {/* 🔥 Typing Title + Gradient */}
        <motion.h2
          className="text-4xl font-bold mb-14 text-center bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {typedText}
          <span className="border-r-2 border-indigo-500 animate-pulse ml-1"></span>
        </motion.h2>

        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-14">

          {/* LEFT SIDE – CONTACT INFO + MAP */}
          <motion.div
            className="relative bg-zinc-900/40 backdrop-blur-xl p-8 rounded-2xl border border-zinc-700 shadow-xl"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold mb-6">Get In Touch</h3>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Mail className="text-indigo-400" />
                <p className="text-gray-300 text-lg">dipakkorek@gmail.com</p>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="text-indigo-400" />
                <p className="text-gray-300 text-lg">+91 7447862816</p>
              </div>

              <div className="flex items-center gap-4">
                <MapPin className="text-indigo-400" />
                <p className="text-gray-300 text-lg">Nashik, Maharashtra</p>
              </div>

            
              {/* 🌍 Map Section with Glow + 3D Tilt */}
              <motion.div
                className="w-full max-w-6xl mt-16 relative group"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                whileHover={{ rotateX: 8, rotateY: -8, scale: 1.02 }}
              >
                {/* Floating Animated Icons */}
                <Mail className="absolute -top-6 left-6 text-indigo-400 animate-bounce" />
                <MapPin className="absolute top-1/2 -right-6 text-pink-400 animate-ping" />
                <Phone className="absolute -bottom-6 left-1/2 text-green-400 animate-bounce" />

                <h3 className="text-2xl mb-6 font-semibold text-center">Find Me on Map</h3>

                <div className="relative overflow-hidden rounded-2xl border border-indigo-500/40 shadow-[0_0_25px_rgba(99,102,241,0.6)]">
                  <iframe
                    title="Nashik Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60353.50110817315!2d73.745!3d19.9975"
                    width="100%"
                    height="350"
                    allowFullScreen=""
                    loading="lazy"
                    className="rounded-2xl"
                  ></iframe>

                  {/* Pulsing Marker */}
                  <div className="absolute top-1/2 left-1/2 w-5 h-5 bg-red-500 rounded-full animate-ping"></div>
                  <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-red-600 rounded-full"></div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT FORM */}
          <motion.form
            onSubmit={handleSubmit}
            className="bg-zinc-900/40 backdrop-blur-xl p-8 rounded-2xl border border-zinc-700 shadow-xl flex flex-col gap-8"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Floating Input */}
            <div className="relative">
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="peer w-full p-4 bg-zinc-800 rounded-xl border border-zinc-700 outline-none text-white focus:border-indigo-500"
              />
              <label className="absolute left-4 top-4 text-gray-400 transition-all peer-focus:-top-3 peer-focus:text-sm peer-valid:-top-3 peer-valid:text-sm bg-black px-1">
                Full Name
              </label>
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className={`peer w-full p-4 bg-zinc-800 rounded-xl border outline-none text-white ${
                  emailError ? "border-red-500" : "border-zinc-700 focus:border-indigo-500"
                }`}
              />
              <label className="absolute left-4 top-4 text-gray-400 transition-all peer-focus:-top-3 peer-focus:text-sm peer-valid:-top-3 peer-valid:text-sm bg-black px-1">
                Email Address
              </label>

              {emailError && (
                <p className="text-red-400 text-sm mt-1">Enter a valid email address</p>
              )}
            </div>

            {/* Message */}
            <div className="relative">
              <textarea
                name="message"
                rows="5"
                required
                value={formData.message}
                onChange={handleChange}
                className="peer w-full p-4 bg-zinc-800 rounded-xl border border-zinc-700 outline-none text-white focus:border-indigo-500 resize-none"
              />
              <label className="absolute left-4 top-4 text-gray-400 transition-all peer-focus:-top-3 peer-focus:text-sm peer-valid:-top-3 peer-valid:text-sm bg-black px-1">
                Message
              </label>
            </div>

            {/* Submit */}
            <button
              disabled={isSubmitting || emailError}
              className={`w-fit px-8 py-4 rounded-xl flex items-center gap-2 font-semibold transition ${
                emailError || isSubmitting
                  ? "bg-gray-600 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              {isSubmitting ? "Sending..." : "Send Message"} <Send size={18} />
            </button>

            {status === "error" && (
              <p className="text-red-400">Something went wrong. Try again.</p>
            )}
          </motion.form>
        </div>
      </section>
    </>
  );
};

export default Contact;
