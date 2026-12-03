import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Html, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { readTokens } from "../lib/tokens";
import { useGlowTexture } from "../lib/glow";

const T = readTokens();
const ACCENT = T.accent;
const ICE = T.onDark;
const NAVY = T.dark;

export const engineLabels = ["Power Apps", "Power Automate", "Zvolv", "Mendix", "n8n", "Flutter", "Claude AI", "REST APIs"];
const NODES = 14;
const RING = 1.55;
const LABEL_R = 2.15;
const CAM_DIST = 9;

type Props = { visible: boolean; reduced: boolean; onInteract: () => void; onReady: () => void };

function Engine({ reduced }: { reduced: boolean }) {
  const labelRing = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Sprite>(null);
  const nodes = useRef<(THREE.Mesh | null)[]>([]);
  const labelObjs = useRef<(THREE.Group | null)[]>([]);
  const labelEls = useRef<(HTMLSpanElement | null)[]>([]);
  const glow = useGlowTexture();
  const camera = useThree((s) => s.camera);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  const spokes = useMemo(() => {
    const pos: number[] = [];
    for (let i = 0; i < NODES; i++) {
      const a = (i / NODES) * Math.PI * 2;
      pos.push(0, 0, 0, Math.cos(a) * RING, 0, Math.sin(a) * RING);
    }
    return new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  }, []);
  useEffect(() => () => spokes.dispose(), [spokes]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (!reduced) {
      if (labelRing.current) labelRing.current.rotation.y += dt * 0.16;
      if (inner.current) { inner.current.rotation.y += dt * 0.35; inner.current.rotation.x += dt * 0.18; }
      const k = 1 + Math.sin(t * 1.6) * 0.05;
      core.current?.scale.setScalar(k);
      halo.current?.scale.setScalar(2.6 + Math.sin(t * 1.6) * 0.18);
      nodes.current.forEach((m, i) => m?.scale.setScalar(1 + Math.sin(t * 2 + i * 0.7) * 0.28));
    }
    // Labels on the far side fade back, so the ring reads as a ring.
    labelObjs.current.forEach((o, i) => {
      const el = labelEls.current[i];
      if (!o || !el) return;
      o.getWorldPosition(tmp).applyMatrix4(camera.matrixWorldInverse);
      const d = -tmp.z;
      const f = THREE.MathUtils.clamp((d - (CAM_DIST - LABEL_R)) / (2 * LABEL_R), 0, 1);
      el.style.opacity = String(1 - f * 0.7);
    });
  });

  const metal = { color: ICE, metalness: 0.9, roughness: 0.22, envMapIntensity: 1.8 } as const;

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[-3, 3, 4]} intensity={1.5} color={ICE} />
      <pointLight position={[0, 0, 0]} intensity={4} distance={4} color={ACCENT} />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={6} color={ICE} position={[-4, 2, 3]} scale={[6, 1.2, 1]} />
        <Lightformer form="rect" intensity={5} color={ICE} position={[4, -2, 2]} scale={[5, 0.8, 1]} />
        <Lightformer form="ring" intensity={2.4} color={ACCENT} position={[0, 3.5, -2]} scale={3} />
        <Lightformer form="rect" intensity={1.2} color={NAVY} position={[0, -4, 3]} scale={[8, 2, 1]} />
      </Environment>

      {/* Glass shell, metal lattice, glowing core */}
      <mesh>
        <sphereGeometry args={[1.12, 64, 64]} />
        <meshPhysicalMaterial color={T.glassLight} transmission={0.92} thickness={0.9} roughness={0.04} ior={1.25} clearcoat={1} envMapIntensity={1.6} transparent />
      </mesh>
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.66, 1]} />
        <meshStandardMaterial {...metal} flatShading />
      </mesh>
      <mesh ref={core}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshBasicMaterial color={ACCENT} toneMapped={false} />
      </mesh>
      <sprite ref={halo} scale={2.6}>
        <spriteMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.85} toneMapped={false} />
      </sprite>

      {/* Glowing node ring with spokes */}
      <group rotation={[0.32, 0, 0.08]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[RING, 0.012, 12, 200]} />
          <meshBasicMaterial color={ICE} transparent opacity={0.6} />
        </mesh>
        <lineSegments geometry={spokes}>
          <lineBasicMaterial color={ACCENT} transparent opacity={0.28} />
        </lineSegments>
        {Array.from({ length: NODES }, (_, i) => {
          const a = (i / NODES) * Math.PI * 2;
          return (
            <mesh key={i} ref={(m) => { nodes.current[i] = m; }} position={[Math.cos(a) * RING, 0, Math.sin(a) * RING]}>
              <sphereGeometry args={[0.07, 16, 16]} />
              <meshBasicMaterial color={ACCENT} toneMapped={false} />
            </mesh>
          );
        })}
      </group>

      {/* Orbiting tool labels */}
      <group ref={labelRing} rotation={[0.2, 0, 0]}>
        {engineLabels.map((name, i) => {
          const a = (i / engineLabels.length) * Math.PI * 2;
          return (
            <group key={name} ref={(g) => { labelObjs.current[i] = g; }} position={[Math.cos(a) * LABEL_R, Math.sin(i * 1.7) * 0.35, Math.sin(a) * LABEL_R]}>
              <Html center zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
                <span className="eng-pill" ref={(el) => { labelEls.current[i] = el; }}>{name}</span>
              </Html>
            </group>
          );
        })}
      </group>
    </>
  );
}

/** Drag-to-turn viewer: limited polar angle, no zoom, inertia, slow auto-rotate while idle. */
function Controls({ reduced, onInteract }: { reduced: boolean; onInteract: () => void }) {
  const dom = useThree((s) => s.gl.domElement);
  const timer = useRef(0);
  const ref = useRef<{ autoRotate: boolean } | null>(null);

  useEffect(() => {
    // Let vertical swipes scroll the page; horizontal drags turn the model.
    dom.style.touchAction = "pan-y";
    return () => window.clearTimeout(timer.current);
  }, [dom]);

  return (
    <OrbitControls
      ref={(c) => { ref.current = c as unknown as { autoRotate: boolean } | null; }}
      enableZoom={false}
      enablePan={false}
      enableDamping
      dampingFactor={0.07}
      rotateSpeed={0.75}
      minPolarAngle={Math.PI / 2 - 0.5}
      maxPolarAngle={Math.PI / 2 + 0.5}
      autoRotate={!reduced}
      autoRotateSpeed={0.9}
      onStart={() => {
        onInteract();
        window.clearTimeout(timer.current);
        if (ref.current) ref.current.autoRotate = false;
      }}
      onEnd={() => {
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => { if (ref.current && !reduced) ref.current.autoRotate = true; }, 2500);
      }}
    />
  );
}

export default function EngineScene({ visible, reduced, onInteract, onReady }: Props) {
  return (
    <Canvas
      frameloop={visible ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.5, CAM_DIST], fov: 35 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); onReady(); }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Engine reduced={reduced} />
      <Controls reduced={reduced} onInteract={onInteract} />
    </Canvas>
  );
}
