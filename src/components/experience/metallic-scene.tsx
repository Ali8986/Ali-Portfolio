"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  CatmullRomCurve3,
  CanvasTexture,
  Color,
  EquirectangularReflectionMapping,
  type Group,
  MeshPhysicalMaterial,
  type Scene,
  TubeGeometry,
  Vector2,
  Vector3,
} from "three";
import { Component, useCallback, useEffect, useMemo, useRef } from "react";
import type { ReactNode } from "react";

type MetallicSceneProps = {
  onReady: () => void;
  onFailure: () => void;
};

function createReflectionMap() {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 384;
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Unable to create the sculpture reflection map.");
  }

  const sky = context.createLinearGradient(0, 0, 0, canvas.height);
  sky.addColorStop(0, "#323936");
  sky.addColorStop(0.26, "#111513");
  sky.addColorStop(0.5, "#a9b0a9");
  sky.addColorStop(0.54, "#303632");
  sky.addColorStop(0.78, "#101311");
  sky.addColorStop(1, "#454c47");
  context.fillStyle = sky;
  context.fillRect(0, 0, canvas.width, canvas.height);

  const highlightBands = [
    { x: 90, width: 24, opacity: 0.78 },
    { x: 150, width: 5, opacity: 0.55 },
    { x: 350, width: 54, opacity: 0.82 },
    { x: 395, width: 12, opacity: 0.48 },
    { x: 638, width: 33, opacity: 0.74 },
  ];

  for (const band of highlightBands) {
    const highlight = context.createLinearGradient(
      band.x,
      0,
      band.x + band.width,
      0,
    );
    highlight.addColorStop(0, "transparent");
    highlight.addColorStop(0.45, `rgb(239 244 237 / ${band.opacity})`);
    highlight.addColorStop(1, "transparent");
    context.fillStyle = highlight;
    context.fillRect(band.x, 22, band.width, canvas.height - 44);
  }

  const limeLight = context.createRadialGradient(545, 154, 4, 545, 154, 112);
  limeLight.addColorStop(0, "rgb(196 255 59 / 44%)");
  limeLight.addColorStop(1, "rgb(196 255 59 / 0%)");
  context.fillStyle = limeLight;
  context.fillRect(420, 30, 250, 250);

  const texture = new CanvasTexture(canvas);
  texture.mapping = EquirectangularReflectionMapping;
  texture.colorSpace = "srgb";
  texture.needsUpdate = true;
  return texture;
}

function createSculptureGeometry() {
  const points: Vector3[] = [];
  const segments = 420;

  for (let index = 0; index <= segments; index += 1) {
    const angle = (index / segments) * Math.PI * 2;
    const radius = 1.04 + 0.37 * Math.cos(3 * angle + 0.34);
    points.push(
      new Vector3(
        radius * Math.cos(angle),
        radius * Math.sin(angle),
        0.56 * Math.sin(3 * angle + 0.34),
      ),
    );
  }

  const curve = new CatmullRomCurve3(points, true, "centripetal");
  return new TubeGeometry(curve, 420, 0.115, 20, true);
}

function Sculpture() {
  const groupRef = useRef<Group>(null);
  const target = useRef(new Vector2());
  const material = useMemo(
    () =>
      new MeshPhysicalMaterial({
        color: new Color("#e0e5df"),
        metalness: 1,
        roughness: 0.16,
        clearcoat: 0.82,
        clearcoatRoughness: 0.12,
        envMapIntensity: 1.35,
      }),
    [],
  );
  const geometry = useMemo(() => createSculptureGeometry(), []);
  const accentGeometry = useMemo(() => {
    const points = [];
    for (let index = 0; index <= 120; index += 1) {
      const angle = -0.55 + (index / 120) * 1.18;
      const radius = 1.04 + 0.37 * Math.cos(3 * angle + 0.34);
      points.push(
        new Vector3(
          radius * Math.cos(angle),
          radius * Math.sin(angle),
          0.56 * Math.sin(3 * angle + 0.34) + 0.008,
        ),
      );
    }

    return new TubeGeometry(
      new CatmullRomCurve3(points, false, "centripetal"),
      120,
      0.012,
      8,
      false,
    );
  }, []);

  useEffect(
    () => () => {
      geometry.dispose();
      accentGeometry.dispose();
      material.dispose();
    },
    [accentGeometry, geometry, material],
  );

  const elapsedTime = useRef(0);

  useFrame(({ pointer }, delta) => {
    const group = groupRef.current;
    if (!group) return;

    target.current.set(pointer.x, pointer.y);
    elapsedTime.current += delta;
    const time = elapsedTime.current;
    const easing = 1 - Math.exp(-delta * 2.2);

    group.rotation.y +=
      ((time * 0.12 + target.current.x * 0.16) - group.rotation.y) * easing;
    group.rotation.x +=
      ((Math.sin(time * 0.22) * 0.12 - target.current.y * 0.12) -
        group.rotation.x) *
      easing;
    group.rotation.z +=
      (Math.sin(time * 0.17) * 0.035 - group.rotation.z) * easing;
  });

  return (
    <group ref={groupRef} scale={0.88}>
      <mesh geometry={geometry} material={material} />
      <mesh geometry={accentGeometry}>
        <meshBasicMaterial
          color="#c4ff3b"
          depthTest={false}
          opacity={0.88}
          toneMapped={false}
          transparent
        />
      </mesh>
      <mesh position={[0.02, -0.01, -0.08]} scale={0.16}>
        <icosahedronGeometry args={[1, 3]} />
        <meshPhysicalMaterial
          color="#c4ff3b"
          emissive="#c4ff3b"
          emissiveIntensity={0.42}
          metalness={0.8}
          roughness={0.24}
        />
      </mesh>
    </group>
  );
}

class SceneErrorBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error("The 3D hero could not be rendered.", error);
    this.props.onFailure();
  }

  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

export default function MetallicScene({
  onReady,
  onFailure,
}: MetallicSceneProps) {
  const readyRef = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const environmentRef = useRef<{
    reflection: CanvasTexture;
    scene: Scene;
    previousEnvironment: Scene["environment"];
    previousIntensity: Scene["environmentIntensity"];
  } | null>(null);

  const handleContextLost = useCallback((event: Event) => {
    event.preventDefault();
    onFailure();
  }, [onFailure]);

  const markReady = () => {
    if (readyRef.current) return;
    readyRef.current = true;
    onReady();
  };

  useEffect(
    () => () => {
      canvasRef.current?.removeEventListener(
        "webglcontextlost",
        handleContextLost,
      );
      const environment = environmentRef.current;
      if (environment) {
        environment.scene.environment = environment.previousEnvironment;
        environment.scene.environmentIntensity = environment.previousIntensity;
        environment.reflection.dispose();
      }
    },
    [handleContextLost],
  );

  return (
    <SceneErrorBoundary onFailure={onFailure}>
      <Canvas
        aria-hidden="true"
        camera={{ fov: 34, position: [0, 0, 5.2] }}
        className="metallic-scene__canvas"
        dpr={[1, 1.5]}
        frameloop="always"
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        onCreated={(state) => {
          try {
            const reflection = createReflectionMap();
            environmentRef.current = {
              reflection,
              scene: state.scene,
              previousEnvironment: state.scene.environment,
              previousIntensity: state.scene.environmentIntensity,
            };
            state.scene.environment = reflection;
            state.scene.environmentIntensity = 1.25;
          } catch (error) {
            console.error("Unable to prepare the sculpture lighting.", error);
            onFailure();
            return;
          }

          canvasRef.current = state.gl.domElement;
          canvasRef.current.addEventListener(
            "webglcontextlost",
            handleContextLost,
          );
          markReady();
        }}
      >
        <ambientLight intensity={0.32} />
        <directionalLight color="#f0f3ed" intensity={3.2} position={[3, 4, 4]} />
        <directionalLight
          color="#b4c0bb"
          intensity={2.2}
          position={[-4, -1, 2]}
        />
        <pointLight
          color="#c4ff3b"
          distance={5}
          intensity={15}
          position={[1.8, 1.4, -1]}
        />
        <pointLight
          color="#e5ece5"
          distance={7}
          intensity={8}
          position={[-2.8, 0.4, 2]}
        />
        <Sculpture />
      </Canvas>
    </SceneErrorBoundary>
  );
}
