"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Image from 'next/image';

const logos = [
  { src: "/images/cooked.png", alt: "Hallmark" },
  { src: "/images/cooked.png", alt: "Cooled" },
  { src: "/images/cooked.png", alt: "Hayley Nenzes" },
  { src: "/images/cooked.png", alt: "Just Human" },
  { src: "/images/cooked.png", alt: "Just Human" },
];

const InfiniteSlider = () => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const firstSliderRef = useRef<HTMLDivElement>(null);
  const secondSliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const duration = 20;

    const tl = gsap.timeline({ repeat: -1 });

    if (firstSliderRef.current && secondSliderRef.current) {
      tl.to(firstSliderRef.current, {
        xPercent: -100,
        duration: duration,
        ease: "none",
      });

      tl.to(secondSliderRef.current, {
        xPercent: -100,
        duration: duration,
        ease: "none",
      }, `-=${duration}`);
    }

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className="overflow-hidden relative w-[70%]">
      <div className="flex space-x-4" ref={sliderRef}>
        <div className="flex space-x-4 items-center" ref={firstSliderRef}>
          {logos.map((logo, index) => (
            <div key={`logo-1-${index}`} className="w-32 h-12 relative flex-shrink-0">
              <Image
                src={logo.src}
                alt={logo.alt}
                layout="fill"
                objectFit="contain"
              />
            </div>
          ))}
        </div>
        <div className="flex space-x-4 items-center absolute left-full" ref={secondSliderRef}>
          {logos.map((logo, index) => (
            <div key={`logo-2-${index}`} className="w-32 h-12 relative flex-shrink-0">
              <Image
                src={logo.src}
                alt={logo.alt}
                layout="fill"
                objectFit="contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfiniteSlider