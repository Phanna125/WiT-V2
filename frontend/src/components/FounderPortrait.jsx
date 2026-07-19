import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FounderPortrait() {
  const containerRef = useRef();
  const imageRef = useRef();

  useEffect(() => {
    if (!imageRef.current || !containerRef.current) return;

    // Initialize state in GSAP (start slightly pulled up)
    gsap.set(imageRef.current, {
      yPercent: -7.5,
      scale: 1,
    });

    // Subtle parallax effect on scroll (-7.5% to +7.5% travel)
    const tl = gsap.to(imageRef.current, {
      yPercent: 7.5,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      }
    });

    return () => tl.kill();
  }, []);

  const handleMouseEnter = () => {
    gsap.to(imageRef.current, {
      scale: 1.05,
      filter: 'grayscale(80%) contrast(110%)',
      duration: 0.6,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleMouseLeave = () => {
    gsap.to(imageRef.current, {
      scale: 1.0,
      filter: 'grayscale(100%) contrast(110%)',
      duration: 0.6,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  return (
    <div 
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '450px',
        aspectRatio: '3/4',
        margin: '0 auto',
        overflow: 'hidden',
        borderRadius: '200px 200px 20px 20px', // Sleek arch/pill shape
        border: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-secondary)', // Subtle background if image has transparent parts
      }}
    >
      <img 
        ref={imageRef}
        src="/Phal_Phanna.png" 
        alt="Phal Phanna - Founder"
        style={{
          width: '100%',
          height: '115%', // Extra height for parallax travel
          objectFit: 'cover',
          objectPosition: 'center top',
          filter: 'grayscale(100%) contrast(110%)',
          cursor: 'pointer',
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      />
    </div>
  );
}
