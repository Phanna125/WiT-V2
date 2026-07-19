import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function IphoneMockup() {
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);
  const phoneRef = useRef(null);
  const frontFaceRef = useRef(null);
  const backFaceRef = useRef(null);
  const sideEdgesRef = useRef(null);
  const glossRef = useRef(null);
  const backGlossRef = useRef(null);

  const [scale, setScale] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect mobile/tablet screen sizes
    const media = window.matchMedia('(max-width: 1024px)');
    setIsMobile(media.matches);
    const listener = (e) => setIsMobile(e.matches);
    media.addEventListener('change', listener);

    // Dynamic viewport height scaling
    const handleResize = () => {
      const targetHeight = window.innerHeight * 0.8;
      const baseHeight = 815;
      const newScale = Math.min(targetHeight / baseHeight, 1);
      setScale(newScale);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      media.removeEventListener('change', listener);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // 3D Parallax Mouse Hover Tilt
  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      // Calculate normalized mouse positions (-0.5 to 0.5)
      const xOffset = (clientX / innerWidth) - 0.5;
      const yOffset = (clientY / innerHeight) - 0.5;

      // Smoothly tilt the wrapper container on mouse hover
      gsap.to(wrapperRef.current, {
        rotateX: -yOffset * 18, // tilt up/down
        rotateY: xOffset * 18,  // tilt left/right
        duration: 0.8,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (wrapperRef.current) {
        gsap.set(wrapperRef.current, { rotateX: 0, rotateY: 0 });
      }
    };
  }, [isMobile]);

  useEffect(() => {
    if (!phoneRef.current) return;

    // Initial states for Hero Section (slanted and rotated slightly to the left)
    gsap.set(phoneRef.current, {
      xPercent: -50,
      yPercent: -50,
      rotateY: -22,
      rotateX: 12,
      rotateZ: 2,
      scale: 0.82,
      y: 0,
      x: 0,
      opacity: isMobile ? 0.25 : 1
    });
    gsap.set(frontFaceRef.current, { opacity: 1 });
    gsap.set(backFaceRef.current, { opacity: 0 });
    gsap.set(sideEdgesRef.current, { opacity: 1 });

    if (glossRef.current) {
      gsap.set(glossRef.current, { backgroundPosition: '150% 150%' });
    }
    if (backGlossRef.current) {
      gsap.set(backGlossRef.current, { backgroundPosition: '150% 150%' });
    }

    // Create GSAP scroll animation timeline matching flowty reference rotations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.scroll-sections',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      }
    });

    // 0 -> 0.3: Rotate to side profile showing left edge with organic tilt
    tl.to(phoneRef.current, {
      rotateY: -90,
      rotateX: 6,
      rotateZ: -2,
      duration: 0.3,
      ease: 'power1.inOut',
    }, 0)
      // Fade front face out and back face in slightly before 90deg
      .to(frontFaceRef.current, {
        opacity: 0,
        duration: 0.1,
        ease: 'power1.inOut'
      }, 0.15)
      .to(sideEdgesRef.current, {
        opacity: 1,
        duration: 0.1,
        ease: 'power1.inOut'
      }, 0.15)
      .to(backFaceRef.current, {
        opacity: 1,
        duration: 0.1,
        ease: 'power1.inOut'
      }, 0.15)

      // 0.3 -> 0.55: Rotate further to show back profile with organic tilt
      .to(phoneRef.current, {
        rotateY: -180,
        rotateX: -8,
        rotateZ: 3,
        duration: 0.25,
        ease: 'power1.inOut',
      }, 0.3)

      // 0.55 -> 0.70: Rotate back to show screen again, straightening out
      .to(phoneRef.current, {
        rotateY: -360,
        rotateX: 0,
        rotateZ: 0,
        scale: 1,
        duration: 0.15,
        ease: 'power1.inOut',
      }, 0.55)
      // Fade front face back in and back face out
      .to(frontFaceRef.current, {
        opacity: 1,
        duration: 0.1,
        ease: 'power1.inOut'
      }, 0.55)
      .to(sideEdgesRef.current, {
        opacity: 0,
        duration: 0.12,
        ease: 'power1.inOut'
      }, 0.58)
      .to(backFaceRef.current, {
        opacity: 0,
        duration: 0.1,
        ease: 'power1.inOut'
      }, 0.55);

    // Dynamic Gloss shine sweep across the screen/back based on scroll trigger
    if (glossRef.current) {
      tl.to(glossRef.current, {
        backgroundPosition: '-50% -50%',
        duration: 0.70,
        ease: 'none',
      }, 0);
    }
    if (backGlossRef.current) {
      tl.to(backGlossRef.current, {
        backgroundPosition: '-50% -50%',
        duration: 0.70,
        ease: 'none',
      }, 0);
    }

    // Fade out and scale down to 0 from 0.70 to 0.75, so it is completely hidden during Section 4
    tl.to(phoneRef.current, {
      scale: 0,
      opacity: 0,
      duration: 0.05,
      ease: 'power2.in',
    }, 0.70);

    return () => tl.kill();
  }, [isMobile]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0,
        right: isMobile ? '0' : '6%',
        width: isMobile ? '100%' : '56%',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: isMobile ? 1 : 5, // behind text on mobile
        perspective: '1500px',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* 3D Phone Scale Wrapper */}
      <div
        ref={wrapperRef}
        style={{
          transform: `scale(${isMobile ? scale * 0.7 : scale})`,
          transformStyle: 'preserve-3d',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform 0.2s ease-out',
        }}
      >
        {/* 3D Phone Body */}
        <div
          ref={phoneRef}
          style={{
            width: '396px',
            height: '815px',
            transformStyle: 'preserve-3d',
            position: 'absolute',
            top: '50%',
            left: '50%',
            willChange: 'transform',
          }}
        >
          {/* FRONT FACE (Screen & Bezel) */}
          <div
            ref={frontFaceRef}
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              WebkitBackfaceVisibility: 'hidden',
              backfaceVisibility: 'hidden',
              boxSizing: 'border-box',
              borderRadius: '48px',
              backgroundColor: 'transparent',
              boxShadow: '0 34px 70px -24px rgba(0, 0, 0, 0.78)',
              overflow: 'hidden',
              transform: 'translateZ(8px)', // Push forward by half thickness
            }}
          >
            {/* This asset already includes the iPhone frame, so render it directly. */}
            <img
              src="/mockup_phone_clean.png"
              alt="Wedding Mockup Screen"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '48px',
              }}
            />
            {/* Gloss Overlay */}
            <div
              ref={glossRef}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(110deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.18) 50%, rgba(255,255,255,0) 70%)',
                backgroundSize: '250% 250%',
                backgroundPosition: '150% 150%',
                zIndex: 10,
                pointerEvents: 'none',
              }}
            />
          </div>

          {/* BACK FACE (Titanium shell & Camera Bump) */}
          <div
            ref={backFaceRef}
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              WebkitBackfaceVisibility: 'hidden',
              backfaceVisibility: 'hidden',
              transform: 'translateZ(-8px) rotateY(180deg)', // Push backward and rotate Y
              boxSizing: 'border-box',
              borderRadius: '44px',
              border: '8px solid #1e1f29',
              backgroundColor: '#131418', // Solid opaque dark grey fallback
              backgroundImage: 'linear-gradient(135deg, #2b2c35 0%, #131418 100%)', // Opaque gradient
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Back Gloss Overlay */}
            <div
              ref={backGlossRef}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(110deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0) 70%)',
                backgroundSize: '250% 250%',
                backgroundPosition: '150% 150%',
                zIndex: 10,
                pointerEvents: 'none',
                borderRadius: '44px',
              }}
            />
            {/* Camera Module Bump */}
            <div
              style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                width: '100px',
                height: '100px',
                borderRadius: '24px',
                backgroundColor: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: 'inset 0 0 8px rgba(0,0,0,0.5)',
              }}
            >
              {/* Lenses */}
              <div style={{ ...lensStyle, top: '12px', left: '12px' }} />
              <div style={{ ...lensStyle, bottom: '12px', left: '12px' }} />
              <div style={{ ...lensStyle, top: '28px', right: '12px' }} />
              {/* Flash */}
              <div style={{ position: 'absolute', top: '14px', right: '22px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#fefefe', border: '1px solid #ddd' }} />
              {/* LiDAR */}
              <div style={{ position: 'absolute', bottom: '16px', right: '20px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#151515' }} />
            </div>

            {/* WiT Branding Monogram */}
            <div
              style={{
                fontSize: '2.5rem',
                fontWeight: '800',
                color: 'rgba(255, 255, 255, 0.08)',
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.04em',
              }}
            >
              WiT
            </div>
          </div>

          {/* 3D SIDE EDGES (Extrudes phone depth during scroll transition) */}
          <div ref={sideEdgesRef}>
            {/* Left Side */}
            <div
              style={{
                position: 'absolute',
                width: '16px',
                height: '100%',
                left: '50%',
                top: 0,
                background: 'linear-gradient(to bottom, #2b2c37, #131418)',
                borderLeft: '1px solid rgba(255,255,255,0.1)',
                borderRight: '1px solid rgba(255,255,255,0.1)',
                transform: 'translateX(-50%) rotateY(-90deg) translateZ(198px)',
              }}
            />
            {/* Right Side */}
            <div
              style={{
                position: 'absolute',
                width: '16px',
                height: '100%',
                left: '50%',
                top: 0,
                background: 'linear-gradient(to bottom, #2b2c37, #131418)',
                borderLeft: '1px solid rgba(255,255,255,0.1)',
                borderRight: '1px solid rgba(255,255,255,0.1)',
                transform: 'translateX(-50%) rotateY(90deg) translateZ(198px)',
              }}
            />
            {/* Top Edge */}
            <div
              style={{
                position: 'absolute',
                width: '396px',
                height: '16px',
                left: 0,
                top: '50%',
                background: 'linear-gradient(to right, #2b2c37, #131418)',
                transform: 'translateY(-50%) rotateX(90deg) translateZ(407px)',
              }}
            />
            {/* Bottom Edge */}
            <div
              style={{
                position: 'absolute',
                width: '396px',
                height: '16px',
                left: 0,
                top: '50%',
                background: 'linear-gradient(to right, #2b2c37, #131418)',
                transform: 'translateY(-50%) rotateX(-90deg) translateZ(407px)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// Reusable styling for camera lenses
const lensStyle = {
  position: 'absolute',
  width: '32px',
  height: '32px',
  borderRadius: '50%',
  background: 'radial-gradient(circle at 30% 30%, #3a3b45 0%, #0d0d10 70%)',
  border: '2px solid #22232a',
  boxShadow: '0 4px 6px rgba(0,0,0,0.5)',
};
