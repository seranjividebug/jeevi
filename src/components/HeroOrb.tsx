import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

const ACCENT = "#ff693d";
const ICE = "#e9f0f5";
const NAVY = "#172c45";

/** Soft radial glow used as an additive sprite behind the core. */
function useGlowTexture() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, "rgba(255,105,61,0.95)");
    grad.addColorStop(0.35, "rgba(255,105,61,0.35)");
    grad.addColorStop(1, "rgba(255,105,61,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

/** Position on an ellipse around the orb, in the gaps between the five diagram nodes. */
const around = (deg: number, z = 0): [number, number, number] => {
  const a = (deg * Math.PI) / 180;
  return [Math.cos(a) * 1.55, Math.sin(a) * 1.3, z];
};

function Scene() {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Sprite>(null);
  const ring = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const el = useThree((s) => s.gl.domElement);
  const glow = useGlowTexture();

  useEffect(() => {
    const on = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      pointer.current.x = THREE.MathUtils.clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1.2, 1.2);
      pointer.current.y = THREE.MathUtils.clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1.2, 1.2);
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, [el]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const g = group.current;
    if (g) {
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.current.x * 0.4 + t * 0.12, 3, dt);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.current.y * 0.22, 3, dt);
    }
    const breathe = 1 + Math.sin(t * 1.6) * 0.045;
    core.current?.scale.setScalar(breathe);
    halo.current?.scale.setScalar(3.1 + Math.sin(t * 1.6) * 0.18);
    if (ring.current) ring.current.rotation.z = t * 0.2;
  });

  const metal = { color: ICE, metalness: 0.55, roughness: 0.3, envMapIntensity: 2 } as const;

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[-3, 3, 4]} intensity={1.6} color={ICE} />
      <pointLight position={[0, 0, 0.4]} intensity={3.5} distance={3} color={ACCENT} />
      <directionalLight position={[3, -2, 3]} intensity={1.1} color={ICE} />

      {/* Reflections are built in the scene: ice strips, one tangerine accent. No HDR file is downloaded. */}
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={6} color={ICE} position={[-4, 2, 3]} scale={[6, 1.2, 1]} />
        <Lightformer form="rect" intensity={5} color={ICE} position={[4, -2, 2]} scale={[5, 0.8, 1]} />
        <Lightformer form="ring" intensity={2.4} color={ACCENT} position={[0, 3.5, -2]} scale={3} />
        <Lightformer form="rect" intensity={1.2} color={NAVY} position={[0, -4, 3]} scale={[8, 2, 1]} />
      </Environment>

      <group ref={group} scale={0.92}>
        <sprite ref={halo} scale={3.1}>
          <spriteMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.8} toneMapped={false} />
        </sprite>
        <mesh ref={core}>
          <sphereGeometry args={[0.5, 48, 48]} />
          <meshBasicMaterial color={ACCENT} toneMapped={false} />
        </mesh>
        <mesh>
          <sphereGeometry args={[1, 96, 96]} />
          <meshPhysicalMaterial
            color="#27486e"
            transparent
            opacity={0.5}
            roughness={0.06}
            metalness={0.25}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.5}
          />
        </mesh>
        <mesh ref={ring} rotation={[1.25, 0.25, 0]}>
          <torusGeometry args={[1.22, 0.008, 12, 160]} />
          <meshBasicMaterial color={ICE} transparent opacity={0.55} />
        </mesh>
      </group>

      {/* Floating shapes: ice-white metal, plus one tangerine accent. */}
      <Float speed={1.4} rotationIntensity={1.1} floatIntensity={0.7} position={around(55, -0.3)}>
        <mesh scale={0.17}><icosahedronGeometry args={[1, 0]} /><meshStandardMaterial {...metal} /></mesh>
      </Float>
      <Float speed={1.1} rotationIntensity={1.4} floatIntensity={0.5} position={around(-18, -0.2)}>
        <mesh scale={0.16}><torusGeometry args={[1, 0.34, 16, 40]} /><meshStandardMaterial {...metal} /></mesh>
      </Float>
      <Float speed={1.6} rotationIntensity={1.2} floatIntensity={0.6} position={around(-90, -0.2)}>
        <mesh scale={0.15}><dodecahedronGeometry args={[1, 0]} /><meshStandardMaterial {...metal} /></mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={1.3} floatIntensity={0.5} position={around(-165, -0.3)}>
        <mesh scale={0.13}><boxGeometry args={[1.3, 1.3, 1.3]} /><meshStandardMaterial {...metal} /></mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={1.6} floatIntensity={0.8} position={around(125, -0.1)}>
        <mesh scale={0.16}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={0.35} metalness={0.4} roughness={0.35} />
        </mesh>
      </Float>
    </>
  );
}

export default function HeroOrb({ visible, onReady }: { visible: boolean; onReady: () => void }) {
  return (
    <Canvas
      frameloop={visible ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 35 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); onReady(); }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Scene />
    </Canvas>
  );
}
