"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

interface MenuLink {
  title: string;
  href: string;
}

const menuLinks: MenuLink[] = [
  { title: "HOME", href: "/" },
  { title: "EXPLORE", href: "/dashboard" },
  { title: "BILLING", href: "/billing" },
  { title: "About", href: "/about" },
  { title: "Social", href: "/social" },
];

export default function HeaderMenu() {
  const [open, setOpen] = useState<boolean>(false);
  const t1 = useRef<gsap.core.Timeline | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => setOpen(prev => !prev);

  useGSAP(() => {
    // Initial setup
    gsap.set(".menu-link-inner", { 
      yPercent: 100,
    });
    
    gsap.set(".overlay", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)"
    });

    // Create the main timeline
    t1.current = gsap.timeline({ paused: true })
      .to(".overlay", {
        duration: 0.8,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "power4.inOut",
      })
      .to(".menu-link-inner", {
        yPercent: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      }, "-=0.4");

  }, { scope: containerRef });

  useEffect(() => {
    if (t1.current) {
      if (open) {
        t1.current.play();
      } else {
        t1.current.reverse();
      }
    }
  }, [open]);

  return (
    <div ref={containerRef} className="relative z-50">
      {/* Hamburger Button */}
      <button 
        className="flex flex-col items-center justify-center h-full space-y-0.5 transition-all duration-200"
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <div 
          className={`w-8 h-0.5 bg-black transition-all duration-300 ${
            open ? "translate-x-2" : ""
          }`}
        />
        <div 
          className={`w-8 h-0.5 bg-black transition-all duration-300 ${
            open ? "-translate-x-2" : ""
          }`}
        />
      </button>

      {/* Overlay Menu */}
      <div className="overlay fixed inset-0 bg-white flex justify-center items-center">
        {/* Close Button */}
        <button 
          className="fixed top-0 right-0 p-3 z-10"
          onClick={toggleMenu}
          aria-label="Close menu"
          style={{
            padding: `clamp(2rem, 2vw, 300rem) clamp(1rem, 1.5vw, 300rem)`,
          }}
        >
          <div className="w-8 h-8 relative">
            <div className={`absolute w-full h-0.5 bg-black transition-all duration-300 ${
              open ? "rotate-45 translate-y-0.5" : ""
            }`} />
            <div className={`absolute w-full mt-1 h-0.5 bg-black transition-all duration-300 ${
              open ? "-rotate-45 -translate-y-0.5 translate-x-1" : ""
            }`} />
          </div>
        </button>

        {/* Menu Content */}
        <nav 
          className="w-[95%] lg:w-[50%] flex flex-col justify-center"
          style={{
            padding: `clamp(1rem, 1vw, 3rem) clamp(1rem, 5vw, 5rem)`,
          }}
        >
          {menuLinks.map((link, index) => (
            <div key={link.href} className="menu-link overflow-hidden">
              <Link 
                href={link.href}
                className={`menu-link-inner block ${
                  index % 2 === 0 ? "text-right text-black" : "text-green-500 italic"
                }`}
                onClick={toggleMenu}
              >
                <h1 
                  className="font-light tri uppercase hover:tracking-wider transition-all duration-300"
                  style={{
                    fontSize: `clamp(4rem, 7vw, 600rem)`,
                    lineHeight: '1'
                  }}
                >
                  {link.title}
                </h1>
              </Link>
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}