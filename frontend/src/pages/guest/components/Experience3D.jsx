import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, ContactShadows, Sparkles, RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';

export default function Experience3D({ scrollProgress, wedding }) {
  const { viewport } = useThree();
  const isMobile = viewport.aspect < 1;
  const mobileScale = isMobile ? viewport.aspect * 1.25 : 1;
  const boxPositionY = isMobile ? -0.2 : -1.4;

  const groupRef = useRef();
  const lidRef = useRef();
  const cardRef = useRef();
  const textRef = useRef();
  const subTextRef = useRef();
  const cameraGroup = useRef();

  // Vibrant Cartoon Toon Materials
  const boxMaterial = useMemo(
    () =>
      new THREE.MeshToonMaterial({
        color: '#FFD166', // Vibrant Cartoon Sunny Yellow Box
      }),
    []
  );

  const lidMaterial = useMemo(
    () =>
      new THREE.MeshToonMaterial({
        color: '#FF5376', // Vibrant Cartoon Coral Pink Lid
      }),
    []
  );

  const ribbonMaterial = useMemo(
    () =>
      new THREE.MeshToonMaterial({
        color: '#4ECDC4', // Vibrant Cartoon Cyan Ribbon & Accents
      }),
    []
  );

  const goldBadgeMaterial = useMemo(
    () =>
      new THREE.MeshToonMaterial({
        color: '#FFC107',
      }),
    []
  );

  const cardPlateMaterial = useMemo(
    () =>
      new THREE.MeshToonMaterial({
        color: '#FFFDF9', // Cream Ivory Enamel Card Plaque
      }),
    []
  );

  const outlineMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#1C1917',
        side: THREE.BackSide,
      }),
    []
  );

  useFrame((state) => {
    const p = scrollProgress.current || 0;

    // 1. Lid Opening
    if (lidRef.current) {
      let lidAngle = 0;
      if (p > 0.05 && p <= 0.1) {
        lidAngle = THREE.MathUtils.lerp(0, Math.PI * 0.65, (p - 0.05) * 20);
      } else if (p > 0.1 && p < 0.96) {
        lidAngle = Math.PI * 0.65;
      } else if (p >= 0.96 && p <= 1.0) {
        lidAngle = THREE.MathUtils.lerp(Math.PI * 0.65, 0, (p - 0.96) * 25);
      }
      lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, -lidAngle, 0.1);
    }

    // 2. Card Rising & Presentation Tilt
    if (cardRef.current) {
      let cardY = -0.3;
      let cardRotX = -Math.PI / 2;
      let cardZ = 0;

      const PRESENTATION_ANGLE = -Math.PI / 8;

      if (p > 0.1 && p <= 0.16) {
        const localP = (p - 0.1) / 0.06;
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

    // 3. Camera Zoom
    if (cameraGroup.current) {
      let camZ = 6;
      let camY = 2.5;

      if (p > 0.16 && p <= 0.21) {
        const localP = (p - 0.16) / 0.05;
        camZ = THREE.MathUtils.lerp(6, -6.0, localP);
        camY = THREE.MathUtils.lerp(2.5, 1.8, localP);
      } else if (p > 0.21 && p < 0.87) {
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

      const parallaxM = p > 0.18 && p < 0.9 ? 0 : 0.05;
      state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 2 * parallaxM, 0.1);

      if (p < 0.16 || p > 0.92) {
        state.camera.lookAt(0, 0.5, 0);
      } else {
        const target = new THREE.Vector3(0, 1.8, -15.0);
        state.camera.lookAt(target);
      }
    }

    // 4. Fade 3D Text
    if (textRef.current && subTextRef.current) {
      let opacity = 1;
      if (p > 0.18 && p <= 0.2) {
        opacity = 1 - (p - 0.18) / 0.02;
      } else if (p > 0.2 && p < 0.88) {
        opacity = 0;
      } else if (p >= 0.88 && p < 0.92) {
        opacity = (p - 0.88) / 0.04;
      } else if (p >= 0.92) {
        opacity = 1;
      }

      textRef.current.fillOpacity = opacity;
      subTextRef.current.fillOpacity = opacity;
    }
  });

  return (
    <>
      {/* Bright Cartoon Studio Lighting */}
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 8, 5]} intensity={2.0} color="#FFFDF9" castShadow />
      <directionalLight position={[-5, -4, -5]} intensity={0.6} color="#FFD166" />

      <group ref={cameraGroup}>
        <Float speed={2} rotationIntensity={0.08} floatIntensity={0.15}>
          <group ref={groupRef} position={[0, boxPositionY, 0]} scale={mobileScale}>
            {/* Box Base (Sunny Yellow with Cartoon Black Stroke) */}
            <group position={[0, -0.6, 0]}>
              <RoundedBox args={[4.2, 1.2, 3.2]} radius={0.1} smoothness={4} receiveShadow castShadow material={boxMaterial} />
              <RoundedBox args={[4.28, 1.28, 3.28]} radius={0.12} smoothness={4} material={outlineMaterial} />
            </group>

            {/* Inner Ribbon Trim (Cyan Accent) */}
            <RoundedBox args={[4.0, 0.1, 3.0]} radius={0.04} smoothness={2} position={[0, 0.01, 0]} material={ribbonMaterial} />

            {/* Box Lid (Coral Pink with Cartoon Black Stroke) */}
            <group position={[0, 0.05, -1.6]} ref={lidRef}>
              <group position={[0, 0.25, 1.6]}>
                <RoundedBox args={[4.3, 0.5, 3.3]} radius={0.1} smoothness={4} castShadow material={lidMaterial} />
                <RoundedBox args={[4.38, 0.58, 3.38]} radius={0.12} smoothness={4} material={outlineMaterial} />
              </group>

              {/* Gold Logo Emblem Badge on Lid */}
              <group position={[0, 0.53, 1.6]} rotation={[-Math.PI / 2, 0, 0]}>
                <mesh material={goldBadgeMaterial} receiveShadow castShadow>
                  <cylinderGeometry args={[0.55, 0.55, 0.04, 32]} />
                </mesh>
                <mesh position={[0, 0, 0]} material={outlineMaterial}>
                  <cylinderGeometry args={[0.58, 0.58, 0.02, 32]} />
                </mesh>
                <Text
                  position={[0, 0.03, 0]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  fontSize={0.42}
                  fontWeight={800}
                  color="#1C1917"
                  anchorX="center"
                  anchorY="middle"
                >
                  WiT
                </Text>
              </group>
            </group>

            {/* 🌟 Special 3D Royal Plaque for Couple Name */}
            <group ref={cardRef} position={[0, -0.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              {/* Ivory Card Plaque */}
              <RoundedBox args={[3.8, 1.4, 0.06]} radius={0.08} smoothness={4} material={cardPlateMaterial} />
              <RoundedBox args={[3.88, 1.48, 0.04]} radius={0.1} smoothness={4} position={[0, 0, -0.02]} material={outlineMaterial} />

              {/* Gold Plaque Frame Border */}
              <RoundedBox args={[3.6, 1.2, 0.07]} radius={0.06} smoothness={4} position={[0, 0, 0.01]} material={goldBadgeMaterial} />
              <RoundedBox args={[3.48, 1.08, 0.08]} radius={0.05} smoothness={4} position={[0, 0, 0.02]} material={cardPlateMaterial} />

              {/* Special Couple Names */}
              <Text
                ref={textRef}
                position={[0, 0.15, 0.06]}
                fontSize={0.34}
                fontWeight={800}
                color="#FF5376"
                letterSpacing={0.06}
                anchorX="center"
                strokeWidth={0.012}
                strokeColor="#1C1917"
              >
                {wedding?.groomName} & {wedding?.brideName}
              </Text>
              <Text
                ref={subTextRef}
                position={[0, -0.25, 0.06]}
                fontSize={0.12}
                fontWeight={800}
                color="#1C1917"
                letterSpacing={0.25}
                anchorX="center"
              >
                — YOU ARE INVITED —
              </Text>
            </group>
          </group>
        </Float>
      </group>

      {/* Floating Cartoon Sparkle Stars */}
      <Sparkles count={40} scale={6} size={2.5} speed={0.4} opacity={0.9} color="#FF5376" position={[0, 1.5, 0]} />
      <Sparkles count={35} scale={6} size={2.5} speed={0.4} opacity={0.9} color="#FFD166" position={[0, 1.5, 0]} />

      {/* Stylized Floor Shadow */}
      <ContactShadows resolution={1024} scale={20} blur={2.0} opacity={0.6} far={10} color="#1C1917" position={[0, -2.5, 0]} />
    </>
  );
}
