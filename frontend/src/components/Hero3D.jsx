import { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Environment, useGLTF, useTexture } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

function DeviceMorph({ isMobile }) {
  const groupRef = useRef();
  const iphoneRef = useRef();
  const screenMaterialRef = useRef(null);
  
  // Load models and textures from the local public folder
  const { scene: iphoneScene } = useGLTF('/models/iphone_16_-_free.glb');
  const heroTexture = useTexture('/mockup_screen.png');
  const seatingTexture = useTexture('/seating_chart_mockup.png');
  const budgetTexture = useTexture('/budget_mockup.png?v=2');

  // Enhance materials
  useEffect(() => {
    // Standard image textures need flipY = true (default for TextureLoader)
    // The mockup images contain a full phone with huge white padding.
    // We crop into the center UI by setting repeat and offset.
    const cropUMin = 0.29;
    const cropUMax = 0.71;
    const cropVMin = 0.05;
    const cropVMax = 0.95;

    [heroTexture, seatingTexture, budgetTexture].forEach(tex => {
      if (tex) {
        // GLTF models expect flipY = false for their textures.
        // This fixes the upside-down mirroring issue.
        tex.flipY = false;
        tex.repeat.set(cropUMax - cropUMin, cropVMax - cropVMin);
        tex.offset.set(cropUMin, cropVMin);
        tex.needsUpdate = true;
      }
    });

    // Dark titanium for iPhone - find screen by geometry dimensions
    iphoneScene.traverse((child) => {
      if (child.isMesh) {
        // Calculate geometry bounds to identify the screen
        child.geometry.computeBoundingBox();
        const box = child.geometry.boundingBox;
        const size = new THREE.Vector3();
        box.getSize(size);
        
        // Screen mesh: perfectly flat (z~0), phone-sized (~6.5 x ~14.1)
        const isScreenGeometry = 
          size.z < 0.01 && 
          size.x > 5.0 && size.x < 8.0 && 
          size.y > 12.0 && size.y < 16.0;

        if (isScreenGeometry) {
          // Remap UVs from atlas [0.018, 0.48] x [0, 1] to full [0, 1] x [0, 1]
          const uvAttr = child.geometry.getAttribute('uv');
          if (uvAttr) {
            const uvArray = uvAttr.array;
            // Find actual UV min/max
            let uMin = Infinity, uMax = -Infinity, vMin = Infinity, vMax = -Infinity;
            for (let i = 0; i < uvArray.length; i += 2) {
              uMin = Math.min(uMin, uvArray[i]);
              uMax = Math.max(uMax, uvArray[i]);
              vMin = Math.min(vMin, uvArray[i + 1]);
              vMax = Math.max(vMax, uvArray[i + 1]);
            }
            // Normalize UVs to [0, 1]
            const uRange = uMax - uMin || 1;
            const vRange = vMax - vMin || 1;
            for (let i = 0; i < uvArray.length; i += 2) {
              uvArray[i] = (uvArray[i] - uMin) / uRange;
              uvArray[i + 1] = (uvArray[i + 1] - vMin) / vRange;
            }
            uvAttr.needsUpdate = true;
          }

          // Use MeshBasicMaterial (unlit) so the screen looks like a real display
          // Phone screens are self-illuminated, not affected by scene lighting
          child.material = new THREE.MeshBasicMaterial({
            map: heroTexture,
            toneMapped: false,
          });
          screenMaterialRef.current = child.material;
          return;
        }
        // Elegant Apple Deep Purple Titanium Finish
        const meshName = (child.name || '').toLowerCase();
        const matName = (child.material?.name || '').toLowerCase();

        const isGlassOrBezel =
          meshName.includes('screen') ||
          meshName.includes('display') ||
          meshName.includes('glass') ||
          meshName.includes('bezel') ||
          meshName.includes('island') ||
          meshName.includes('sensor') ||
          matName.includes('screen') ||
          matName.includes('glass') ||
          matName.includes('bezel');

        if (isGlassOrBezel) {
          child.material = child.material.clone();
          child.material.color = new THREE.Color('#080808');
          child.material.roughness = 0.05;
          child.material.metalness = 0.9;
        } else {
          // Deep Imperial Purple Titanium Body
          child.material = child.material.clone();
          child.material.color = new THREE.Color('#3B225E');
          child.material.roughness = 0.45; // Satin metallic finish
          child.material.metalness = 0.85;
        }
      }
    });
  }, [iphoneScene, heroTexture, seatingTexture, budgetTexture]);
  const scrollVelocityRef = useRef(0);

  // Premium mouse interactivity & dynamic scroll velocity tilt (disabled on mobile)
  useFrame((state, delta) => {
    if (groupRef.current && !isMobile) {
      // Decay the scroll velocity over time so it smoothly returns to flat when scrolling stops
      scrollVelocityRef.current = THREE.MathUtils.damp(scrollVelocityRef.current, 0, 4, delta);
      const velocityTilt = THREE.MathUtils.clamp(scrollVelocityRef.current / 2000, -0.35, 0.35);

      const targetX = (state.pointer.x * Math.PI) / 6;
      // Combine mouse Y with scroll velocity tilt for dynamic feedback
      const targetY = (state.pointer.y * Math.PI) / 10 + velocityTilt;
      
      // Framerate-independent damping for buttery smooth rotation
      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetY, 4, delta);
      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetX, 4, delta);
      
      // Subtle position shift (parallax effect)
      groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, 1.7 + state.pointer.x * 0.15, 3, delta);
      groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, state.pointer.y * 0.15, 3, delta);
    }
  });

    // Setup GSAP animation within the single 3D scene!
    useEffect(() => {
      if (!iphoneRef.current) return;
  
      const baseScale = isMobile ? 0.20 : 0.42;
  
      // Initial states for Hero Section (slanted/angled)
      gsap.set(iphoneRef.current.scale, { x: baseScale, y: baseScale, z: baseScale });
      gsap.set(iphoneRef.current.rotation, { x: 0.15, y: -0.3, z: 0.05 });
      
      // Create timeline linked to scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.scroll-sections',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress;
            scrollVelocityRef.current = self.getVelocity();
            
            if (screenMaterialRef.current) {
              let targetTexture = heroTexture;
              // Swap textures exactly halfway through the spins (0.20 and 0.50) when the phone is facing away
              if (progress >= 0.20 && progress < 0.50) {
                targetTexture = seatingTexture;
              } else if (progress >= 0.50) {
                targetTexture = budgetTexture;
              }
              if (screenMaterialRef.current.map !== targetTexture) {
                screenMaterialRef.current.map = targetTexture;
                screenMaterialRef.current.needsUpdate = true;
              }
            }
          }
        }
      });
  
      // Intro slight drift (0.00 to 0.10)
      tl.to(iphoneRef.current.rotation, {
        y: -0.5,
        x: 0.2,
        ease: 'none',
        duration: 0.10
      }, 0.0)
      
      // Rotation Spin 1 (Hero -> Section 2): 0.10 to 0.30
      .to(iphoneRef.current.rotation, {
        x: 0.08,
        y: -2 * Math.PI - 0.25,
        z: -0.05,
        ease: 'power3.inOut',
        duration: 0.20
      }, 0.10)
      // Depth Effect: Pull back into the screen during the spin
      .to(iphoneRef.current.position, {
        z: -1.2,
        ease: 'sine.inOut',
        duration: 0.10
      }, 0.10)
      .to(iphoneRef.current.position, {
        z: 0,
        ease: 'sine.inOut',
        duration: 0.10
      }, 0.20)
      
      // Feature 1 Idle Drift (0.30 to 0.40)
      .to(iphoneRef.current.rotation, {
        y: -2 * Math.PI - 0.45,
        x: 0.12,
        ease: 'none',
        duration: 0.10
      }, 0.30)
      .to(iphoneRef.current.position, {
        y: 0.1,
        ease: 'none',
        duration: 0.10
      }, 0.30)
      
      // Rotation Spin 2 (Section 2 -> Section 3): 0.40 to 0.60
      .to(iphoneRef.current.rotation, {
        x: 0.15,
        y: -4 * Math.PI - 0.3,
        z: 0.05,
        ease: 'power3.inOut',
        duration: 0.20
      }, 0.40)
      // Depth Effect 2
      .to(iphoneRef.current.position, {
        z: -1.2,
        y: 0, // reset y
        ease: 'sine.inOut',
        duration: 0.10
      }, 0.40)
      .to(iphoneRef.current.position, {
        z: 0,
        ease: 'sine.inOut',
        duration: 0.10
      }, 0.50)
      
      // Feature 2 Idle Drift (0.60 to 0.80)
      .to(iphoneRef.current.rotation, {
        y: -4 * Math.PI - 0.5,
        x: 0.2,
        ease: 'none',
        duration: 0.20
      }, 0.60)
      .to(iphoneRef.current.position, {
        y: -0.2,
        ease: 'none',
        duration: 0.20
      }, 0.60)
      
      // Scale down and pull back to disappear completely before the Guest Section enters
      .to(iphoneRef.current.scale, {
        x: 0,
        y: 0,
        z: 0,
        ease: 'power2.in',
        duration: 0.05
      }, 0.80)
      .to(iphoneRef.current.position, {
        z: -2,
        ease: 'power2.in',
        duration: 0.05
      }, 0.80)
      
      // CRITICAL: Force the timeline to have exactly a 1.0 duration.
      // This ensures that our absolute times (like 0.60) perfectly map to scroll progress percentages.
      .set(iphoneRef.current.position, { z: -2 }, 1.0);
  
      return () => tl.kill();
    }, [isMobile, heroTexture, seatingTexture, budgetTexture]);

  return (
    <group ref={groupRef} position={[isMobile ? 0 : 1.7, 0, 0]}>
      <Float speed={isMobile ? 1 : 1.5} rotationIntensity={0.35} floatIntensity={1.5} floatingRange={[-0.08, 0.08]}>
        {/* Phase 1: iPhone */}
        <group ref={iphoneRef}>
          <primitive object={iphoneScene} scale={[1, 1, 1]} position={[0, 0, 0]} />
        </group>
      </Float>
    </group>
  );
}

export default function Hero3D() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1024px)');
    setIsMobile(media.matches);
    const listener = (e) => setIsMobile(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  return (
    <div style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      width: '100%', 
      height: '100vh', 
      zIndex: isMobile ? 1 : 0, // place behind text on mobile viewports
      pointerEvents: 'none',
      background: 'transparent',
      opacity: isMobile ? 0.25 : 1, // watermark opacity on mobile
      transition: 'opacity 0.3s ease'
    }}>
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />
        <ambientLight intensity={1.8} />
        <directionalLight position={[10, 10, 5]} intensity={2.0} color="#ffffff" />
        <directionalLight position={[-10, 10, -5]} intensity={1.2} color="#C084FC" />
        <Environment preset="city" />
        <Suspense fallback={null}>
          <DeviceMorph isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}
