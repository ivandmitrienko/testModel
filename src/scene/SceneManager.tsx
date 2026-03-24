import { useEffect, useRef } from "react";
import { initScene } from "../engine";
import type { EngineRuntime, ViewMode } from "../types";

interface SceneManagerProps {
  addRequestId: number;
  is2DMode: boolean;
}

export const SceneManager = ({ addRequestId, is2DMode }: SceneManagerProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const runtimeRef = useRef<EngineRuntime | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }
    const runtime = initScene(container);
    runtimeRef.current = runtime;

    return () => {
      runtimeRef.current = null;
      runtime.dispose();
    };
  }, []);

  useEffect(() => {
    if (addRequestId === 0) {
      return;
    }
    runtimeRef.current?.addCube();
  }, [addRequestId]);

  useEffect(() => {
    const mode: ViewMode = is2DMode ? "2d" : "3d";
    runtimeRef.current?.setViewMode(mode);
  }, [is2DMode]);

  return (
    <div className={`scene-root-wrapper ${is2DMode ? "to-2d" : "to-3d"}`}>
      <div className="scene-root" ref={containerRef} />
      <div aria-hidden="true" className="scene-switch-overlay" />
    </div>
  );
};
