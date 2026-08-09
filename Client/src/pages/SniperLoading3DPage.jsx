import React, { useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Cylinder, Sphere, Sparkles } from '@react-three/drei';
import { EffectComposer, Bloom, DepthOfField, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

// ----------------------------------------------------
// 3D Scene Elements
// ----------------------------------------------------

const ShooterPlaceholder = () => {
  return (
    <group position={[0, 0, 0]}>
      {/* TODO: Replace with your PUBG/CSGO Character GLTF using useGLTF */}
      {/* Player Body */}
      <Cylinder args={[0.4, 0.4, 1.8, 16]} position={[0, 0.9, 0]}>
        <meshStandardMaterial color="#1f2937" roughness={0.8} />
      </Cylinder>
      {/* Player Head */}
      <Sphere args={[0.25, 16, 16]} position={[0, 2.05, 0]}>
        <meshStandardMaterial color="#374151" roughness={0.8} />
      </Sphere>

      {/* AWM Gun Placeholder */}
      <group position={[0.3, 1.4, -0.5]}>
        {/* TODO: Replace with AWM GLTF */}
        <Box args={[0.1, 0.2, 1.5]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#111827" />
        </Box>
        {/* Barrel */}
        <Cylinder args={[0.02, 0.02, 1]} position={[0, 0.05, -1.2]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#4b5563" />
        </Cylinder>
      </group>
    </group>
  );
};

const TargetPlaceholder = ({ isHit }) => {
  return (
    <group position={[0, 0, -100]}>
      {/* TODO: Replace with Target Character GLTF */}
      <group rotation={isHit ? [-Math.PI / 2.2, 0, 0] : [0, 0, 0]} position={isHit ? [0, 0.4, -1] : [0, 0, 0]}>
        <Cylinder args={[0.4, 0.4, 1.8, 16]} position={[0, 0.9, 0]}>
          <meshStandardMaterial color={isHit ? "#7f1d1d" : "#ef4444"} roughness={0.8} />
        </Cylinder>
        <Sphere args={[0.25, 16, 16]} position={[0, 2.05, 0]}>
          <meshStandardMaterial color={isHit ? "#450a0a" : "#7f1d1d"} roughness={0.8} />
        </Sphere>
      </group>
    </group>
  );
};

const Bullet = ({ positionZ, progress }) => {
  const isVisible = progress > 0 && progress < 100;

  return (
    <group position={[0.3, 1.45, positionZ]} visible={isVisible}>
      {/* Emissive bullet core */}
      <mesh>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color={[10, 8, 2]} toneMapped={false} />
      </mesh>

      {/* Bullet trail */}
      <mesh position={[0, 0, 0.8]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.1, 2, 16]} />
        <meshBasicMaterial color={[5, 4, 1]} toneMapped={false} transparent opacity={0.6} />
      </mesh>

      {/* Dynamic light from bullet */}
      <pointLight color="#fef08a" intensity={2} distance={10} decay={2} />
    </group>
  );
};

const CameraController = ({ progress, bulletZ }) => {
  const vec = new THREE.Vector3();
  const lookAtVec = new THREE.Vector3();

  useFrame((state) => {
    // Base camera position behind the shooter
    let targetX = 1.5;
    let targetY = 1.8;
    let targetZ = 3;
    let targetFov = 60;

    // Look at target initially
    let lookTargetX = 0;
    let lookTargetY = 1.5;
    let lookTargetZ = -100;

    if (progress > 5 && progress < 95) {
      // Cinematic follow mode
      targetX = 1.0;
      targetY = 1.5;
      targetZ = bulletZ + 3;
      targetFov = 35; // Zoom in aggressively

      lookTargetX = 0;
      lookTargetY = 1.45;
      lookTargetZ = bulletZ - 5; // Look slightly ahead of bullet
    } else if (progress >= 95) {
      // Hit mode - camera watches target fall
      targetX = 3;
      targetY = 2;
      targetZ = -93;
      targetFov = 50;

      lookTargetX = 0;
      lookTargetY = 1.0;
      lookTargetZ = -100;
    }

    // Smoothly move camera
    state.camera.fov = THREE.MathUtils.lerp(state.camera.fov, targetFov, 0.05);
    state.camera.position.lerp(vec.set(targetX, targetY, targetZ), 0.08);

    // Maintain a persistent look target across frames for smooth tracking
    if (!state.camera.userData.lookTarget) {
      state.camera.userData.lookTarget = new THREE.Vector3(lookTargetX, lookTargetY, lookTargetZ);
    }

    state.camera.userData.lookTarget.lerp(lookAtVec.set(lookTargetX, lookTargetY, lookTargetZ), 0.1);
    state.camera.lookAt(state.camera.userData.lookTarget);

    state.camera.updateProjectionMatrix();
  });

  return null;
};

// ----------------------------------------------------
// Main Component
// ----------------------------------------------------

export default function SniperLoading3DPage({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let currentP = 0;
    const interval = setInterval(() => {
      // Cinematic loading increments
      currentP += Math.random() * 1.5 + 0.2;
      if (currentP >= 100) {
        currentP = 100;
        clearInterval(interval);
        if (onComplete) setTimeout(onComplete, 2000); // Wait for fall animation
      }
      setProgress(currentP);
    }, 50);
    return () => clearInterval(interval);
  }, [onComplete]);

  // Shooter gun is at Z = -2, Target is at Z = -100
  // Start bullet slightly past muzzle
  const bulletZ = -2 - (98 * (progress / 100));

  return (
    <div className="w-full h-screen bg-black relative overflow-hidden">

      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <Canvas shadows camera={{ position: [2, 2, 5], fov: 60 }}>
          <color attach="background" args={['#02040a']} />
          <fog attach="fog" args={['#02040a', 5, 100]} />

          <ambientLight intensity={0.1} />
          {/* Moody directional moonlight */}
          <directionalLight
            position={[50, 50, -50]}
            intensity={1.0}
            color="#93c5fd"
            castShadow
            shadow-mapSize={[2048, 2048]}
          />
          {/* Spotlight strictly on the shooter to create contrast */}
          <spotLight
            position={[0, 10, 5]}
            intensity={3}
            angle={0.4}
            penumbra={1}
            color="#38bdf8"
          />

          <Suspense fallback={null}>
            <ShooterPlaceholder />
            <TargetPlaceholder isHit={progress >= 100} />
            <Bullet positionZ={bulletZ} progress={progress} />

            {/* Ground */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 0]}>
              <planeGeometry args={[500, 500]} />
              <meshStandardMaterial color="#040812" roughness={0.9} />
            </mesh>

            {/* Environmental Dust/Fog particles */}
            <Sparkles count={800} scale={150} size={2} speed={0.2} opacity={0.15} color="#cbd5e1" />

            <CameraController progress={progress} bulletZ={bulletZ} />

            {/* Cinematic Post Processing */}
            <EffectComposer disableNormalPass>
              <Bloom luminanceThreshold={0.5} mipmapBlur intensity={1.5} />
              <DepthOfField
                focusDistance={progress > 5 && progress < 95 ? 0.02 : 0.05}
                focalLength={0.05}
                bokehScale={4}
                height={480}
              />
              <Vignette eskil={false} offset={0.1} darkness={1.2} />
            </EffectComposer>
          </Suspense>
        </Canvas>
      </div>

      {/* Cinematic UI Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-8 md:p-16">
        <div className="flex justify-between items-start">
          <h1 className="text-3xl md:text-5xl font-black text-white/90 uppercase tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]" style={{ fontFamily: 'monospace' }}>
            {progress === 100 ? 'TARGET NEUTRALIZED' : 'MATCH FOUND'}
          </h1>
          <div className="text-right">
            <div className="text-cyan-400/80 font-mono text-sm tracking-widest mb-1">LOADING ASSETS</div>
            <div className="text-5xl md:text-6xl font-light text-white font-mono drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">{Math.floor(progress)}%</div>
          </div>
        </div>

        {/* Letterbox Bars for Cinematic feel */}
        <div className="absolute top-0 left-0 w-full h-[12vh] bg-black/90"></div>
        <div className="absolute bottom-0 left-0 w-full h-[12vh] bg-black/90"></div>

        {/* Target Lock UI (Scope) - Only visible when bullet is flying */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 ${progress > 10 && progress < 95 ? 'opacity-100' : 'opacity-0'}`}>
          <div className="w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] border-[1.5px] border-cyan-500/30 rounded-full relative shadow-[inset_0_0_40px_rgba(34,211,238,0.1)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-[15%] bg-cyan-400/70"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-[15%] bg-cyan-400/70"></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[15%] h-[1px] bg-cyan-400/70"></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[15%] h-[1px] bg-cyan-400/70"></div>

            {/* Center dot */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee]"></div>

            {/* Data readouts */}
            <div className="absolute top-1/4 -right-24 text-cyan-400/70 text-[11px] font-mono whitespace-nowrap hidden sm:block">DIST: 1.2KM</div>
            <div className="absolute bottom-1/4 -left-24 text-cyan-400/70 text-[11px] font-mono whitespace-nowrap hidden sm:block">WIND: 4M/S NW</div>
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-cyan-400/50 text-[10px] font-mono tracking-widest hidden sm:block">TRACKING_AWM_PROJ</div>
          </div>
        </div>

        {/* Bottom loading bar (inside letterbox) */}
        <div className="absolute bottom-[4vh] left-1/2 -translate-x-1/2 w-[60vw] max-w-[800px] z-20">
          <div className="w-full h-[2px] bg-white/10 overflow-hidden relative">
            <div
              className="absolute top-0 left-0 h-full bg-cyan-400 transition-all duration-100 ease-linear shadow-[0_0_10px_#22d3ee]"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
