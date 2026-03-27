"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerspectiveCamera, Line, Float, Text, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

const PowerLine = ({ color, points, label }: { color: string, points: THREE.Vector3[], label: string }) => {
  const lineRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (lineRef.current) {
      // Gentle floating animation
      lineRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.05;
    }
  });

  return (
    <group ref={lineRef}>
      <Line
        points={points}
        color={color}
        lineWidth={3}
        dashed={false}
      />
      {/* Label at the end of the line */}
      <Text
        position={[points[points.length - 1].x + 0.5, points[points.length - 1].y, 0]}
        fontSize={0.2}
        color={color}
        font="/fonts/Orbitron-Bold.ttf" // Note: Ensure font exists or use default
      >
        {label}
      </Text>
    </group>
  );
};

const Grid = () => {
  return (
    <gridHelper 
      args={[10, 10, "#333", "#111"]} 
      rotation={[Math.PI / 2, 0, 0]} 
      position={[0, 0, -0.1]} 
    />
  );
};

interface PowerCurveChartProps {
  beforePoints?: number[];
  afterPoints?: number[];
}

const PowerCurveChart = ({ beforePoints = [100, 120, 150, 200, 220, 210], afterPoints = [100, 140, 190, 260, 310, 305] }: PowerCurveChartProps) => {
  const scaleX = 1.5;
  const scaleY = 0.01;

  const pointsBefore = useMemo(() => 
    beforePoints.map((p, i) => new THREE.Vector3(i * scaleX - 4, p * scaleY - 1, 0)), 
    [beforePoints]
  );
  
  const pointsAfter = useMemo(() => 
    afterPoints.map((p, i) => new THREE.Vector3(i * scaleX - 4, p * scaleY - 1, 0)), 
    [afterPoints]
  );

  return (
    <div className="w-full h-[400px] glass-card overflow-hidden">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        
        <Suspense fallback={null}>
          <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
            <Grid />
            <PowerLine points={pointsBefore} color="#666" label="STOCK" />
            <PowerLine points={pointsAfter} color="#FF2D20" label="TUNED" />
          </Float>
        </Suspense>

        <ContactShadows opacity={0.2} scale={10} blur={2} far={10} resolution={256} color="#000000" />
      </Canvas>
    </div>
  );
};

export default PowerCurveChart;
