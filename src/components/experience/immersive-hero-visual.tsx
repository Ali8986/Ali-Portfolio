"use client";

import { useCallback, useEffect, useState } from "react";
import type { ComponentType } from "react";
import { HeroVisual } from "@/components/experience/hero-visual";
import { prefersReducedMotion } from "@/lib/motion/preferences";

type MetallicSceneProps = {
  onReady: () => void;
  onFailure: () => void;
};

function canRenderWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    if (!context) return false;
    context.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function isLowCapabilityDevice() {
  const connection = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };

  return (
    connection.connection?.saveData === true ||
    (connection.deviceMemory !== undefined && connection.deviceMemory < 4) ||
    (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency < 4)
  );
}

export function ImmersiveHeroVisual() {
  const [sceneEnabled, setSceneEnabled] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [MetallicScene, setMetallicScene] =
    useState<ComponentType<MetallicSceneProps> | null>(null);
  const handleSceneReady = useCallback(() => setSceneReady(true), []);
  const handleSceneFailure = useCallback(() => {
    setSceneFailed(true);
    setSceneReady(false);
  }, []);

  useEffect(() => {
    const viewport = window.matchMedia("(min-width: 900px)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let webglAvailable: boolean | null = null;

    const updateSceneAvailability = () => {
      const eligible =
        viewport.matches &&
        !prefersReducedMotion() &&
        !isLowCapabilityDevice();
      if (eligible && webglAvailable === null) {
        webglAvailable = canRenderWebGL();
      }

      const available = eligible && webglAvailable === true;
      setSceneEnabled(available);
      if (!available) setSceneReady(false);
    };

    updateSceneAvailability();
    viewport.addEventListener("change", updateSceneAvailability);
    reducedMotion.addEventListener("change", updateSceneAvailability);
    window.addEventListener("resize", updateSceneAvailability);

    return () => {
      viewport.removeEventListener("change", updateSceneAvailability);
      reducedMotion.removeEventListener("change", updateSceneAvailability);
      window.removeEventListener("resize", updateSceneAvailability);
    };
  }, []);

  useEffect(() => {
    if (!sceneEnabled || sceneFailed || MetallicScene) return;

    let active = true;
    import("@/components/experience/metallic-scene")
      .then((module) => {
        if (active) setMetallicScene(() => module.default);
      })
      .catch((error: unknown) => {
        console.error("Unable to load the 3D hero.", error);
        if (active) handleSceneFailure();
      });

    return () => {
      active = false;
    };
  }, [MetallicScene, handleSceneFailure, sceneEnabled, sceneFailed]);

  return (
    <div className="hero-visual" aria-hidden="true">
      <div className={`hero-visual__fallback${sceneReady ? " is-obscured" : ""}`}>
        <HeroVisual />
      </div>
      {sceneEnabled && !sceneFailed && MetallicScene && (
        <div
          className={`hero-visual__scene${sceneReady ? " is-ready" : ""}`}
          data-testid="metallic-scene"
        >
          <MetallicScene
            onFailure={handleSceneFailure}
            onReady={handleSceneReady}
          />
        </div>
      )}
    </div>
  );
}
