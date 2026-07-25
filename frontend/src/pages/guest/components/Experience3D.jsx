import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, ContactShadows, Sparkles, RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';

export default function Experience3D({ scrollProgress, wedding }) {
  const { viewport } = useThree();
  const isMobile = viewport.aspect < 1;
  const mobileScale = isMobile ? viewport.aspect * 1.2 : 1; // Fit perfectly horizontally
  const boxPositionY = isMobile ? -0.2 : -1.5; // Center exactly on mobile

  const groupRef = useRef();
  const lidRef = useRef();
  const cardRef = useRef();
  const textRef = useRef();
  const subTextRef = useRef();
  const cameraGroup = useRef();

  // Premium Materials
  const boxMaterial = useMemo(() => new THREE.MeshStandardMaterial({ 
    color: '#080808', // Deep dark velvet black
    roughness: 0.95,  // High roughness for velvet feel
    metalness: 0.0,
  }), []);

  const goldMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#d4af37',
    roughness: 0.1,
    metalness: 1,
    envMapIntensity: 2
  }), []);

  const cardMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#fff8f0', // Premium off-white paper
    roughness: 1.0, // Fully matte to prevent glare
    metalness: 0.0,
  }), []);

  useFrame((state) => {
    const p = scrollProgress.current || 0;
    
    // Keyframes:
    // 0.0 - 0.1: Box stays closed
    // 0.1 - 0.2: Lid opens
    // 0.2 - 0.35: Card rises and rotates to face camera
    // 0.35 - 0.5: Camera zooms in until card FILLS the screen
    // 0.5 - 0.9: UI overlay takes over
    // 0.9 - 1.0: Camera zooms out, box closes

    // 1. Lid Opening
    if (lidRef.current) {
      let lidAngle = 0;
      if (p > 0.05 && p <= 0.10) {
        lidAngle = THREE.MathUtils.lerp(0, Math.PI * 0.65, (p - 0.05) * 20); // Spans 0.05
      } else if (p > 0.10 && p < 0.96) {
        lidAngle = Math.PI * 0.65;
      } else if (p >= 0.96 && p <= 1.0) {
        lidAngle = THREE.MathUtils.lerp(Math.PI * 0.65, 0, (p - 0.96) * 25); // Spans 0.04
      }
      lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, -lidAngle, 0.1);
    }

    // 2. Card Rising & Presentation Tilt
    if (cardRef.current) {
      let cardY = -0.3; // start inside
      let cardRotX = -Math.PI / 2; // Flat inside box
      let cardZ = 0;
      
      const PRESENTATION_ANGLE = -Math.PI / 8; // Tilted slightly upwards, presenting

      if (p > 0.10 && p <= 0.16) {
        const localP = (p - 0.10) / 0.06;
        cardY = THREE.MathUtils.lerp(-0.3, 1.8, localP);
        cardRotX = THREE.MathUtils.lerp(-Math.PI / 2, PRESENTATION_ANGLE, localP);
        cardZ = THREE.MathUtils.lerp(0, 1.0, localP);
      } else if (p > 0.16 && p < 0.92) {
        cardY = 1.8;
        cardRotX = PRESENTATION_ANGLE;
        cardZ = 1.0;
      } else if (p >= 0.92 && p < 0.96) {
        const localP = (p - 0.92) / 0.04;
        cardY = THREE.MathUtils.lerp(1.8, -0.3, localP);
        cardRotX = THREE.MathUtils.lerp(PRESENTATION_ANGLE, -Math.PI / 2, localP);
        cardZ = THREE.MathUtils.lerp(1.0, 0, localP);
      } else {
        cardY = -0.3;
        cardRotX = -Math.PI / 2;
        cardZ = 0;
      }

      cardRef.current.position.y = THREE.MathUtils.lerp(cardRef.current.position.y, cardY, 0.08);
      cardRef.current.position.z = THREE.MathUtils.lerp(cardRef.current.position.z, cardZ, 0.08);
      cardRef.current.rotation.x = THREE.MathUtils.lerp(cardRef.current.rotation.x, cardRotX, 0.08);
    }

    // 3. Camera Zoom (Pass-Through Transition)
    if (cameraGroup.current) {
      let camZ = 6;
      let camY = 2.5; // Look slightly down at box initially

      if (p > 0.16 && p <= 0.21) {
        const localP = (p - 0.16) / 0.05;
        // Zoom completely THROUGH the card and the box lid into the void
        camZ = THREE.MathUtils.lerp(6, -6.0, localP); 
        camY = THREE.MathUtils.lerp(2.5, 1.8, localP); 
      } else if (p > 0.21 && p < 0.87) {
        // Deep inside the void, past the box
        camZ = -6.0;
        camY = 1.8;
      } else if (p >= 0.87 && p < 0.92) {
        const localP = (p - 0.87) / 0.05;
        camZ = THREE.MathUtils.lerp(-6.0, 6, localP);
        camY = THREE.MathUtils.lerp(1.8, 2.5, localP);
      } else {
        camZ = 6;
      }

      state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, camZ, 0.08);
      state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, camY, 0.08);
      
      // Parallax fades out as we pass through to keep the HTML overlay stable
      const parallaxM = (p > 0.18 && p < 0.90) ? 0 : 0.05;
      state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, (state.pointer.x * 2) * parallaxM, 0.1);
      
      if (p < 0.16 || p > 0.92) {
        // Look at box center
        state.camera.lookAt(0, 0.5, 0); 
      } else {
        // Look straight ahead into the deep void
        const target = new THREE.Vector3(0, 1.8, -15.0);
        state.camera.lookAt(target);
      }
    }

    // 4. Fade out 3D text to make room for HTML Overlays
    if (textRef.current && subTextRef.current) {
      let opacity = 1;
      if (p > 0.18 && p <= 0.20) {
        opacity = 1 - (p - 0.18) / 0.02; // Fade to 0 extremely fast as we pass through
      } else if (p > 0.20 && p < 0.88) {
        opacity = 0;
      } else if (p >= 0.88 && p < 0.92) {
        opacity = (p - 0.88) / 0.04; // Fade back to 1 as camera zooms out
      } else if (p >= 0.92) {
        opacity = 1;
      }
      
      textRef.current.fillOpacity = opacity;
      subTextRef.current.fillOpacity = opacity;
    }
  });

  return (
    <>
      {/* Studio Lighting for Luxury Feel */}
      <Environment preset="studio" />
      <ambientLight intensity={0.1} />
      {/* Volumetric-like soft light coming from above */}
      <spotLight position={[0, 10, 5]} intensity={1.5} angle={0.8} penumbra={1} castShadow color="#fffaf0" />
      {/* Golden fill light from below to highlight the monogram/box */}
      <pointLight position={[0, -2, 5]} intensity={0.5} color="#d4af37" />

      <group ref={cameraGroup}>
        <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.1}>
          <group ref={groupRef} position={[0, boxPositionY, 0]} scale={mobileScale}>
            
            {/* Box Base */}
            <RoundedBox args={[4.2, 1.2, 3.2]} radius={0.05} smoothness={4} position={[0, -0.6, 0]} receiveShadow castShadow material={boxMaterial} />
            
            {/* Inner Gold trim (Base) */}
            <RoundedBox args={[4.0, 0.1, 3.0]} radius={0.02} smoothness={2} position={[0, 0.01, 0]} material={goldMaterial} />
            
            {/* Inner Velvet Cushion (Covers center of gold trim to eliminate blinding reflection) */}
            <RoundedBox args={[3.8, 0.1, 2.8]} radius={0.02} smoothness={2} position={[0, 0.02, 0]} receiveShadow material={boxMaterial} />

            {/* Box Lid - Pivots from back edge */}
            <group position={[0, 0.05, -1.6]} ref={lidRef}>
              <RoundedBox args={[4.2, 0.5, 3.2]} radius={0.05} smoothness={4} position={[0, 0.25, 1.6]} castShadow material={boxMaterial} />
              
              {/* Gold Logo Emblem on Lid */}
              <group position={[0, 0.52, 1.6]} rotation={[-Math.PI / 2, 0, 0]}>
                <mesh material={goldMaterial} receiveShadow castShadow>
                  <cylinderGeometry args={[0.5, 0.5, 0.02, 32]} />
                </mesh>
                <Text 
                  position={[0, 0.02, 0]} 
                  rotation={[-Math.PI / 2, 0, 0]}
                  fontSize={0.4} 
                  color="#111111"
                  anchorX="center" 
                  anchorY="middle"
                >
                  W
                </Text>
              </group>
            </group>

            {/* The Invitation Text (Paper Card Removed per user request) */}
            <group ref={cardRef} position={[0, -0.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <Text 
                ref={textRef}
                position={[0, 0.5, 0]} 
                fontSize={0.35} 
                color="#d4af37" // Beautiful gold text floating in the void
                letterSpacing={0.1}
                anchorX="center"
              >
                {wedding?.groomName} & {wedding?.brideName}
              </Text>
              <Text 
                ref={subTextRef}
                position={[0, -0.2, 0]} 
                fontSize={0.12} 
                color="#ffffff" // Clean white subtext
                letterSpacing={0.4}
                anchorX="center"
              >
                YOU ARE INVITED
              </Text>
            </group>
          </group>
        </Float>
      </group>

      {/* Apple-style floating dust particles */}
      <Sparkles count={40} scale={5} size={0.6} speed={0.05} opacity={0.15} color="#ffd700" position={[0, 1.5, 0]} noise={1} />
      
      {/* Floor Shadows */}
      <ContactShadows resolution={1024} scale={20} blur={2.5} opacity={0.8} far={10} color="#000" position={[0, -2.5, 0]} />
    </>
  );
}
