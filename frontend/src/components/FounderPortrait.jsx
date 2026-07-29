import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Crown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function FounderPortrait() {
  const containerRef = useRef();
  const imageRef = useRef();

  useEffect(() => {
    if (!imageRef.current || !containerRef.current) return;

    gsap.set(imageRef.current, {
      yPercent: -5,
      scale: 1,
    });

    const tl = gsap.to(imageRef.current, {
      yPercent: 5,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });

    return () => tl.kill();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '420px',
        aspectRatio: '1/1',
        margin: '0 auto',
        borderRadius: '24px',
        border: '3.5px solid #1C1917',
        boxShadow: '6px 6px 0px #1C1917, 0 15px 35px rgba(0,0,0,0.06)',
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
      }}
    >
      <img
        ref={imageRef}
        src="/Phal_Phanna.png"
        alt="Phal Phanna - Anime Founder Character"
        style={{
          width: '100%',
          height: '110%',
          objectFit: 'cover',
          objectPosition: 'center top',
        }}
      />

      {/* Floating Anime Founder Badge */}
      <div
        style={{
          position: 'absolute',
          bottom: '16px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'linear-gradient(135deg, #FFD166 0%, #FFC107 100%)',
          border: '2.5px solid #1C1917',
          boxShadow: '3px 3px 0px #1C1917',
          borderRadius: '9999px',
          padding: '6px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '0.85rem',
          fontWeight: 800,
          color: '#1C1917',
          whiteSpace: 'nowrap',
          zIndex: 10,
        }}
      >
        <Crown size={16} /> Phal Phanna • Founder
      </div>
    </div>
  );
}
