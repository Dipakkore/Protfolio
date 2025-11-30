// ProjectsPremium.jsx
import React, { useMemo, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import weather from "../assets/Weather1.JPEG";

/* ---------------------------
   Helper: Scroll Progress Bar
   --------------------------- */
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const width = useTransform(scrollYProgress, (v) => `${v * 100}%`);
  const smoothWidth = useSpring(width, { stiffness: 200, damping: 30 });

  return (
    <motion.div
      aria-hidden
      style={{ width: smoothWidth }}
      className="fixed top-0 left-0 h-1 bg-gradient-to-r from-pink-500 via-violet-500 to-cyan-400 z-[9999]"
    />
  );
};

/* ---------------------------
   Helper: SplitText (word -> letters)
   --------------------------- */
const SplitText = ({ children, className = "" }) => {
  const words = String(children).split(" ");
  return (
    <h2 className={`overflow-hidden ${className}`}>
      {words.map((w, wi) => (
        <span key={wi} className="inline-block mr-2">
          {w.split("").map((ch, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + wi * 0.04 + i * 0.01, duration: 0.36 }}
              className="inline-block"
            >
              {ch}
            </motion.span>
          ))}
        </span>
      ))}
    </h2>
  );
};

/* ---------------------------
   Helper: MagneticImage
   - image attracts toward cursor
   - mobile fallback: simple hover scale
   --------------------------- */
const MagneticImage = ({ src, alt = "project image" }) => {
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const mvS = useMotionValue(1);
  const springX = useSpring(mvX, { stiffness: 300, damping: 30 });
  const springY = useSpring(mvY, { stiffness: 300, damping: 30 });
  const springS = useSpring(mvS, { stiffness: 300, damping: 30 });

  return (
    <motion.div
      className="relative w-full h-[280px] sm:h-[380px] rounded-xl overflow-hidden touch-none"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - (r.left + r.width / 2)) / (r.width / 2); // -1..1
        const py = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        mvX.set(px * 18); // translate px
        mvY.set(py * 18);
        mvS.set(1.05);
      }}
      onMouseLeave={() => {
        mvX.set(0);
        mvY.set(0);
        mvS.set(1);
      }}
      style={{
        perspective: 1200,
      }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{
          x: springX,
          y: springY,
          scale: springS,
          rotateY: useTransform(springX, [-20, 20], [10, -10]),
          rotateX: useTransform(springY, [-20, 20], [-8, 8]),
        }}
        className="w-full h-full object-cover will-change-transform rounded-xl"
        transition={{ type: "spring", stiffness: 160, damping: 18 }}
      />
      {/* subtle overlay glow */}
      <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-t from-black/40 via-transparent to-transparent mix-blend-overlay" />
    </motion.div>
  );
};

/* ---------------------------
   Helper: LiquidMorph - SVG path morph blob
   - animate between two blob paths on project change
   --------------------------- */
const blobA =
  "M439 290.5c40.8 57.6 48.5 144.8 20.6 200.6-27.8 55.9-93.1 79.5-146.6 84.7-53.6 5.3-95.3-8.8-139.8-33.5C80.6 501 39.2 468.8 20.6 422 2 375.3 5.3 313.1 21.6 260.6 37.9 208 67.9 165 116.4 133.2 165 101.5 230.9 80.9 289.8 93.6c58.9 12.7 97.7 84.7 149.2 196.9z";
const blobB =
  "M418.2 261.1c30.9 35.8 37.7 96.5 20.8 138.9-16.9 42.4-60.7 62.2-99.7 69.3-39 7.1-69.4-1.3-100.8-12.7-31.4-11.4-63.7-25.9-85.6-52.6-21.8-26.8-33.3-66.7-28.6-106 4.7-39.2 25.9-78.6 55.8-103.5 29.8-25 67.4-35.6 103.4-38.1 36-2.5 70.2 2.7 119.7 29z";

const LiquidMorph = ({ color = "rgba(255,20,147,0.18)", keySeed = "k" }) => {
  // motion.path will interpolate path strings
  return (
    <svg
      viewBox="0 0 500 600"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 w-full h-full z-0"
      aria-hidden
    >
      <motion.path
        key={keySeed}
        d={blobA}
        animate={{ d: blobB }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        fill={color}
        opacity={0.9}
      />
    </svg>
  );
};

/* ---------------------------
   Main Projects component
   --------------------------- */
const Projects = () => {
  const sceneRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ["start start", "end end"] });

  // progress indicator uses global page scroll; keep top bar too
  // stable index: map scroll progress to integer index
  const projects = useMemo(
    () => [
      {
        title: "Weather App",
        link: "https://weather-app-0111.netlify.app/",
        bgColor: "#0f6fb2",
        image: weather,
      },
      {
        title: "Hotel Listing",
        link: "https://hotel-listing-ffg4.onrender.com/listings",
        bgColor: "#0f4b4b",
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
      },
      {
        title: "DeepCoder",
        link: "https://www.eathungrytiger.com/",
        bgColor: "#d07b14",
        image:
          "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=80",
      },
    ],
    []
  );

  // map progress [0,1] -> [0, n-1] and round to nearest
  const indexMotion = useTransform(scrollYProgress, [0, 1], [0, projects.length - 1]);
  const [active, setActive] = useState(0);
  indexMotion.on("change", (v) => {
    const idx = Math.max(0, Math.min(projects.length - 1, Math.round(v)));
    if (idx !== active) setActive(idx);
  });

  // subtle background color smoothing
  const bgColor = projects[active].bgColor;

  return (
    <section
      id="projects"
      ref={sceneRef}
      className="relative w-full"
      style={{
        height: `${projects.length * 100}vh`,
        transition: "background 0.7s ease",
        background: bgColor,
      }}
    >
      {/* top progress bar (global document scroll) */}
      <ScrollProgress />

      {/* sticky viewport */}
      <div className="sticky top-0 min-h-screen flex items-center justify-center px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={projects[active].title}
            initial={{ opacity: 0, scale: 0.98, clipPath: "circle(5% at 50% 50%)", filter: "blur(6px) contrast(1)" }}
            animate={{ opacity: 1, scale: 1, clipPath: "circle(150% at 50% 50%)", filter: "blur(0px) contrast(1)" }}
            exit={{ opacity: 0, scale: 0.96, clipPath: "circle(0% at 50% 50%)", filter: "blur(6px) contrast(0.9)" }}
            transition={{ duration: 0.8, ease: [0.2, 0.9, 0.2, 1] }}
            className="w-full max-w-5xl relative"
          >
            {/* Liquid morph SVG behind card */}
            <div className="absolute inset-0 -z-10 rounded-3xl overflow-hidden pointer-events-none">
              <LiquidMorph color="rgba(255,20,147,0.12)" keySeed={projects[active].title} />
            </div>

            {/* Glassmorphic Card with 3D tilt + magnetic image */}
            <TiltCard>
              <div className="relative bg-white/6 backdrop-blur-2xl border border-white/12 rounded-3xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Left: Text */}
                <div className="text-center lg:text-left">
                  <SplitText className="text-4xl lg:text-6xl font-extrabold text-white leading-tight" >
                    {projects[active].title}
                  </SplitText>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.28 }}
                    className="mt-4 text-white/90 max-w-xl"
                  >
                    Interactive demo with parallax, liquid morph, magnetic hover and premium UI.
                  </motion.p>

                  <motion.a
                    href={projects[active].link}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.38 }}
                    className="inline-block mt-6 bg-white text-black px-5 py-2 rounded-lg font-semibold hover:scale-105 shadow-lg"
                  >
                    View Project →
                  </motion.a>
                </div>

                {/* Right: Magnetic Image */}
                <MagneticImage src={projects[active].image} alt={projects[active].title} />
              </div>
            </TiltCard>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

/* ---------------------------
   TiltCard: 3D tilt on hover (outer wrapper)
   - uses pointer position to tilt the whole card
   --------------------------- */
const TiltCard = ({ children }) => {
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const sX = useSpring(mvX, { stiffness: 200, damping: 20 });
  const sY = useSpring(mvY, { stiffness: 200, damping: 20 });

  return (
    <motion.div
      className="relative rounded-3xl"
      style={{
        perspective: 1400,
      }}
      onMouseMove={(e) => {
        const r = (e.currentTarget && e.currentTarget.getBoundingClientRect && e.currentTarget.getBoundingClientRect()) || { width: 800, height: 400, left: 0, top: 0 };
        const px = (e.clientX - (r.left + r.width / 2)) / (r.width / 2); // -1..1
        const py = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        mvX.set(px * 10);
        mvY.set(py * -8);
      }}
      onMouseLeave={() => {
        mvX.set(0);
        mvY.set(0);
      }}
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        className="rounded-3xl"
        style={{
          rotateY: sX,
          rotateX: sY,
          transformOrigin: "center",
          willChange: "transform",
        }}
        transition={{ type: "spring", stiffness: 160, damping: 18 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export default Projects;
