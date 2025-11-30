  import React, { useEffect, useState, useRef } from "react";
  import OverlayMenu from "./OverlayMenu";
  import Logo from "../assets/Logo.png";
  import { IoMenu } from "react-icons/io5";

  const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [visible, setVisible] = useState(true);
    const [forceVisible, setForceVisible] = useState(false);

    const lastScrollY = useRef(0);
    const timerId = useRef(null);

    /* 
        1️⃣ Detect Home Section Visibility (Navbar always visible)
    */
    useEffect(() => {
      const homeSection = document.querySelector("#home");

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setForceVisible(true);
            setVisible(true); // Always show on home
          } else {
            setForceVisible(false);
          }
        },
        { threshold: 0.1 }
      );

      if (homeSection) observer.observe(homeSection);

      return () => {
        if (homeSection) observer.unobserve(homeSection);
      };
    }, []);

    /* 
        2️⃣ Hide / Show Navbar on Scroll
  */
    useEffect(() => {
      const handleScroll = () => {
        if (forceVisible) {
          setVisible(true);
          return;
        }

        const current = window.scrollY;

        // Scroll Down => Hide
        if (current > lastScrollY.current) {
          setVisible(false);
        } else {
          // Scroll Up => Show for 3 sec
          setVisible(true);

          if (timerId.current) clearTimeout(timerId.current);

          timerId.current = setTimeout(() => {
            setVisible(false);
          }, 3000);
        }

        lastScrollY.current = current;
      };

      window.addEventListener("scroll", handleScroll, { passive: true });

      return () => {
        window.removeEventListener("scroll", handleScroll);
        if (timerId.current) clearTimeout(timerId.current);
      };
    }, [forceVisible]);

        // JSX

    return (
      <div>
        <nav
          className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 py-5 z-50 transition-transform duration-300 ${
            visible ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img src={Logo} alt="logo" className="w-8 h-8" />
            <div className="text-2xl font-bold text-white hidden sm:block">
              Dipak
            </div>
          </div>

          {/* Hamburger Menu */}
          <button
            onClick={() => setMenuOpen(true)}
            className="text-white text-3xl focus:outline-none"
          >
            <IoMenu />
          </button>
        </nav>

        {/* Overlay Menu */}
        <OverlayMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
    );
  };

  export default Navbar;
