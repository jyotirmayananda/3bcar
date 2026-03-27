"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { 
  PerspectiveCamera, 
  Environment, 
  Float, 
  ContactShadows,
  useScroll,
  Html,
  PresentationControls,
  ScrollControls
} from "@react-three/drei";
import * as THREE from "three";
import { EffectComposer, Bloom, Noise, Vignette } from "@react-three/postprocessing";

const M1Tribute = () => {
  const group = useRef<THREE.Group>(null);
  const doorL = useRef<THREE.Group>(null);
  const doorR = useRef<THREE.Group>(null);
  const scroll = useScroll();

  useFrame((state) => {
    if (!group.current || !doorL.current || !doorR.current) return;
    
    // 1. Full 360 Rotation [Scroll + Continuous Auto-rotation]
    const scrollOffset = scroll.offset;
    const autoRotation = state.clock.elapsedTime * 0.3; // Slow, continuous motion
    group.current.rotation.y = autoRotation + (scrollOffset * Math.PI * 2);

    // 2. Door Opening Animation [Start at 0.5, fully open by 0.9]
    const doorProgress = THREE.MathUtils.smoothstep(scrollOffset, 0.5, 0.9);
    
    // Rotate doors on their hinges
    doorL.current.rotation.y = -doorProgress * 1.5;
    doorR.current.rotation.y = doorProgress * 1.5;

    // 3. Subtle Parallax
    const targetX = state.mouse.x * 0.2;
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, targetX, 0.1);
  });

  return (
    <group ref={group} scale={1.2}>
      {/* Chassis / Body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[4.2, 0.6, 2.2]} />
        <meshStandardMaterial color="#050505" roughness={0.05} metalness={1} />
      </mesh>
      
      {/* Top / Cockpit */}
      <mesh position={[0.2, 0.65, 0]} castShadow>
        <boxGeometry args={[2.5, 0.7, 1.8]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0} metalness={1} opacity={0.8} transparent />
      </mesh>

      {/* Door Left (Animated) */}
      <group ref={doorL} position={[-0.5, 0.3, 1.1]}>
        <mesh position={[1, 0, 0]} castShadow>
          <boxGeometry args={[1.8, 0.6, 0.1]} />
          <meshStandardMaterial color="#080808" roughness={0.1} metalness={1} />
        </mesh>
        {/* Door Handle / Detail */}
        <mesh position={[1.6, 0.1, 0.06]}>
          <boxGeometry args={[0.3, 0.05, 0.02]} />
          <meshStandardMaterial color="#FF2D20" emissive="#FF2D20" emissiveIntensity={2} />
        </mesh>
      </group>

      {/* Door Right (Animated) */}
      <group ref={doorR} position={[-0.5, 0.3, -1.1]}>
        <mesh position={[1, 0, 0]} castShadow>
          <boxGeometry args={[1.8, 0.6, 0.1]} />
          <meshStandardMaterial color="#080808" roughness={0.1} metalness={1} />
        </mesh>
        {/* Door Handle / Detail */}
        <mesh position={[1.6, 0.1, -0.06]}>
          <boxGeometry args={[0.3, 0.05, 0.02]} />
          <meshStandardMaterial color="#FF2D20" emissive="#FF2D20" emissiveIntensity={2} />
        </mesh>
      </group>

      {/* Tail Lights - Neon Red */}
      <mesh position={[-2.1, 0.2, 0.7]}>
        <boxGeometry args={[0.05, 0.2, 0.6]} />
        <meshStandardMaterial color="#FF2D20" emissive="#FF2D20" emissiveIntensity={10} />
      </mesh>
      <mesh position={[-2.1, 0.2, -0.7]}>
        <boxGeometry args={[0.05, 0.2, 0.6]} />
        <meshStandardMaterial color="#FF2D20" emissive="#FF2D20" emissiveIntensity={10} />
      </mesh>

      {/* Wheels / Glow */}
      {[
        [1.5, -0.3, 1],
        [1.5, -0.3, -1],
        [-1.5, -0.3, 1],
        [-1.5, -0.3, -1]
      ].map((pos, i) => (
        <group key={i} position={pos as [number, number, number]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.45, 0.45, 0.3, 32]} />
            <meshStandardMaterial color="#111" roughness={0.5} />
          </mesh>
          <pointLight color="#FF2D20" intensity={0.5} distance={2} />
        </group>
      ))}
    </group>
  );
};

const HeroCarScene = () => {
  return (
    <div className="w-full h-full bg-[#050505]">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={30} />
        
        <color attach="background" args={["#050505"]} />
        <fog attach="fog" args={["#050505", 5, 20]} />
        
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
        <pointLight position={[-10, 5, -10]} color="#FF2D20" intensity={1} />
        <pointLight position={[10, 5, 10]} color="#00BFFF" intensity={0.5} />
        
        <Suspense fallback={<Html center className="text-neon-red font-orbitron animate-pulse uppercase tracking-[0.3em] text-xs">Calibrating Scene...</Html>}>
          <ScrollControls pages={3} damping={0.2}>
            <PresentationControls
              global
              rotation={[0, 0, 0]}
              polar={[-Math.PI / 6, Math.PI / 6]}
              azimuth={[-Math.PI / 4, Math.PI / 4]}
            >
              <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
                <M1Tribute />
              </Float>
            </PresentationControls>
            
            <Environment preset="city" />
            <ContactShadows 
              position={[0, -0.8, 0]} 
              opacity={0.6} 
              scale={20} 
              blur={2.5} 
              far={4.5} 
            />
          </ScrollControls>
        </Suspense>

        <EffectComposer>
          <Bloom luminanceThreshold={0.8} mipmapBlur intensity={1} radius={0.4} />
          <Noise opacity={0.03} />
          <Vignette eskil={false} offset={0.1} darkness={1.2} />
        </EffectComposer>
      </Canvas>
    </div>
  );
};

export default HeroCarScene;
