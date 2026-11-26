"use client";

import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";

type SphereProps = {
  scale: number;
  initialPosition: [number, number, number];
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
  geometry: THREE.BufferGeometry;
};

function SphereGeo({
  scale,
  initialPosition,
  material,
  isActive,
  geometry,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);
  const impulseVec = useRef(new THREE.Vector3());
  const dirVec = useRef(new THREE.Vector3());

  useFrame((_state, delta) => {
    if (!isActive || !api.current) return;
    const clampedDelta = Math.min(0.1, delta);
    const pos = api.current.translation();

    dirVec.current.set(pos.x, pos.y, pos.z).normalize();
    impulseVec.current.set(
      -50 * clampedDelta * scale,
      -150 * clampedDelta * scale,
      -50 * clampedDelta * scale
    );
    dirVec.current.multiply(impulseVec.current);

    api.current.applyImpulse(dirVec.current, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={initialPosition}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={geometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  isActive: boolean;
};

function Pointer({ isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);
  const targetVec = useRef(new THREE.Vector3());
  const pointerVec = useRef(new THREE.Vector3());

  useFrame(({ pointer, viewport }) => {
    if (!isActive || !ref.current) return;
    pointerVec.current.set(
      (pointer.x * viewport.width) / 2,
      (pointer.y * viewport.height) / 2,
      0
    );
    targetVec.current.lerp(pointerVec.current, 0.2);
    ref.current.setNextKinematicTranslation(targetVec.current);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

interface TechStackProps {
  hideTitle?: boolean;
}

const TechStack = ({ hideTitle = false }: TechStackProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Lazy initialize 3D resources only when the component executes
  const { sphereGeometry, materials, textures } = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const imageUrls = [
      "/images/react2.webp",
      "/images/next2.webp",
      "/images/mysql.webp",
      "/images/typescript.webp",
      "/images/javascript.webp",
      "/images/angular.png",
      "/images/java.png",
      "/images/tailwind.png",
    ];

    const loadedTextures = imageUrls.map((url) => loader.load(url));
    const geometry = new THREE.SphereGeometry(1, 20, 20);
    const mats = loadedTextures.map(
      (texture) =>
        new THREE.MeshPhysicalMaterial({
          map: texture,
          emissive: "#ffffff",
          emissiveMap: texture,
          emissiveIntensity: 0.3,
          metalness: 0.5,
          roughness: 1,
          clearcoat: 0.1,
        })
    );

    return {
      sphereGeometry: geometry,
      materials: mats,
      textures: loadedTextures,
    };
  }, []);

  useEffect(() => {
    return () => {
      sphereGeometry.dispose();
      materials.forEach((mat) => mat.dispose());
      textures.forEach((tex) => tex.dispose());
    };
  }, [sphereGeometry, materials, textures]);

  const spheres = useMemo(() => {
    const scales = [0.7, 1, 0.8, 1, 1];
    // Distribución pseudoaleatoria determinista para evitar Math.random en render
    const seeded = (seed: number) => {
      const x = Math.sin(seed * 9301 + 49297) * 233280;
      return x - Math.floor(x);
    };

    return Array.from({ length: 30 }, (_, i) => ({
      scale: scales[Math.floor(seeded(i + 1) * scales.length)],
      materialIndex: i % materials.length,
      initialPosition: [
        (seeded(i * 3 + 1) - 0.5) * 20,
        (seeded(i * 3 + 2) - 0.5) * 20 - 25,
        (seeded(i * 3 + 3) - 0.5) * 20 - 10,
      ] as [number, number, number],
    }));
  }, [materials.length]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="techstack"
      ref={containerRef}
      style={hideTitle ? { marginTop: 0 } : undefined}
    >
      {!hideTitle && <h2> Mi Techstack</h2>}

      <Canvas
        shadows
        dpr={[1, 1.5]}
        frameloop={isVisible ? "always" : "never"}
        gl={{
          alpha: true,
          stencil: false,
          depth: false,
          antialias: false,
          powerPreference: "high-performance",
        }}
        camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
        onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
        className="tech-canvas"
      >
        <ambientLight intensity={1} />
        <spotLight
          position={[20, 20, 25]}
          penumbra={1}
          angle={0.2}
          color="white"
          castShadow
          shadow-mapSize={[256, 256]}
        />
        <directionalLight position={[0, 5, -4]} intensity={2} />
        <Physics gravity={[0, 0, 0]} paused={!isVisible}>
          <Pointer isActive={isVisible} />
          {spheres.map((sphere, i) => (
            <SphereGeo
              key={i}
              scale={sphere.scale}
              initialPosition={sphere.initialPosition}
              geometry={sphereGeometry}
              material={materials[sphere.materialIndex]}
              isActive={isVisible}
            />
          ))}
        </Physics>
        <Environment
          files="/models/char_enviorment.hdr"
          environmentIntensity={0.5}
          environmentRotation={[0, 4, 2]}
        />
        <EffectComposer enableNormalPass={false}>
          <N8AO
            halfRes
            aoSamples={6}
            denoiseSamples={2}
            color="#607D8B"
            aoRadius={2}
            intensity={1.15}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
};

export default TechStack;
