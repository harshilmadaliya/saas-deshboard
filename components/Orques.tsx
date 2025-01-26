'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(TextPlugin, ScrollTrigger);

interface Question {
  question: string;
  author: string;
  role: string;
}
const questions: Question[] = [
  {
    question: "Is this startup solving a real problem effectively?",
    author: "Emily Lawson",
    role: "Tech Enthusiast"
  },
  {
    question: "Would you recommend this app to your friends? Why or why not?",
    author: "Anna Park",
    role: "Early Adopter"
  },
  {
    question: "Does this beta version provide a seamless user experience?",
    author: "Daniel Prescott",
    role: "UX Designer"
  },
  {
    question: "What improvements would you suggest for this startup to succeed?",
    author: "Nathan Blake",
    role: "Investor"
  },
  {
    question: "Is this product ready for the global market?",
    author: "Amelia Hart",
    role: "Startup Mentor"
  },
  {
    question: "How can this app better balance innovation and usability?",
    author: "Sophia Bennett",
    role: "Product Manager"
  }
];

const upperFeatures = [
  "User-friendly review submissions",
  "Data-driven startup insights",
  "Constructive feedback for growth",
];

const lowerFeatures = [
  "Comprehensive analysis of user reviews",
  "Actionable suggestions for improvement",
  "Early access to the latest startups and apps",
];


// Create duplicate arrays for seamless loop
const duplicatedUpperFeatures = [...upperFeatures, ...upperFeatures, ...upperFeatures];
const duplicatedLowerFeatures = [...lowerFeatures, ...lowerFeatures, ...lowerFeatures];

const Orques = () => {
  const headlineRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const upperLayerRef = useRef<HTMLDivElement>(null);
  const lowerLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const text = "Empower every startup and app to thrive with your reviews—turning insights into success, all while keeping it simple and impactful.";

    // Set initial states
    gsap.set(textRef.current, {
      opacity: 0,
    });

    gsap.set(headlineRef.current, {
      filter: 'blur(35px)',
      opacity: 1,
    });

    // Create main animation timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: headlineRef.current,
        start: "top 80%",
        once: true
      }
    });

    // Add animations to timeline
    tl.to(headlineRef.current, {
      filter: 'blur(0px)',
      duration: 1,
      ease: "power2.out"
    })
      .to(textRef.current, {
        opacity: 1,
        duration: 0.5,
      }, "-=1.5")
      .to(textRef.current, {
        duration: 2.5,
        text: {
          value: text,
          speed: 35,
        },
        ease: "none",
      }, "-=1");

    // Infinite scroll animations (keep the same as before)
    if (upperLayerRef.current && lowerLayerRef.current) {
      const upperItemWidth = upperLayerRef.current.children[0].getBoundingClientRect().width + 32;
      const lowerItemWidth = lowerLayerRef.current.children[0].getBoundingClientRect().width + 32;

      gsap.to(upperLayerRef.current, {
        x: `-=${upperItemWidth * 3}`,
        duration: 20,
        repeat: -1,
        ease: "none",
        modifiers: {
          x: gsap.utils.unitize(x => parseFloat(x) % (upperItemWidth * 3))
        }
      });

      gsap.to(lowerLayerRef.current, {
        x: `+=${lowerItemWidth * 3}`,
        duration: 20,
        repeat: -1,
        ease: "none",
        modifiers: {
          x: gsap.utils.unitize(x => parseFloat(x) % (lowerItemWidth * 3))
        }
      });
    }

    // Checkmark animation
    const checkmarks = document.querySelectorAll('.checkmark');
    checkmarks.forEach((checkmark) => {
      gsap.to(checkmark, {
        scale: 1.2,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
      });
    });
  }, []);

  return (
    <div className="min-h-screen man bg-white flex flex-col  overflow-hidden"
      style={{
        padding: `clamp(1rem, 1.5vw, 300rem) clamp(1rem, 1.5vw, 300rem)`,
        gap: `clamp(1rem, 1vw, 300rem)`,
      }}
    >
      {/* Headline container with fixed height */}
      <div
        ref={headlineRef}
        className="relative  w-[100%] lg:w-[70%] md:h-[240px]  mx-auto font-light  flex items-center justify-center"
      >
        <div

          className="text-4xl man   md:text-5xl font-light text-slate-800"
        >
          Empower every startup and app to thrive with your reviews—turning insights into success, all while keeping it simple and impactful.
        </div>
      </div>

      {/* Rest of the component remains the same */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6    w-[100%] lg:w-[75%]      mx-auto ">
        {questions.map((item, index) => (
          <div
            style={{
              padding: `clamp(1rem, 1.25vw, 300rem)`,
            }}
            key={index}
            className=" bg-white rounded-2xl border-2  flex flex-col justify-between border-black/40  transition-all"
          >
            <p className="text-lg text-black mb-4"
              style={{
                fontSize: `clamp(1.25rem, 1.5vw, 300rem)`,
              }}
            >{item.question}</p>
            <div className=" text-black ibm"
              style={{
                fontSize: `clamp(1rem, 0.5vw, 300rem)`,
              }}
            >
              <p className="font-medium">{item.author}</p>
              <p>{item.role}</p>
            </div>
          </div>
        ))}
      </div>
      {/* Lower Layer - Moving Right */}
      <div className="relative w-full overflow-hidden">
        <div
          ref={lowerLayerRef}
          className="flex space-x-8 absolute"
        >
          {duplicatedLowerFeatures.map((feature, index) => (
            <div
              key={index}
              className="flex items-center space-x-2 p-4 bg-slate-50 rounded-lg whitespace-nowrap"
            >
              <svg
                className="checkmark w-5 h-5 text-teal-500"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-black">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Orques;