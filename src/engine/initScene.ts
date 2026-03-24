import {
  Camera,
  Color,
  Mesh,
  OrthographicCamera,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from "three";
import { addCubeToScene, applyViewModeMaterials } from "./cube";
import { createCamera } from "./setupCamera";
import { createControls } from "./setupControls";
import { setupInteraction } from "./setupInteraction";
import { createLights } from "./setupLights";
import { createOrthoCamera } from "./setupOrthoCamera";
import { createRenderer } from "./setupRenderer";
import { setupGround } from "./setupGround";
import { setupResize } from "./setupResize";
import { startRenderLoop } from "./startRenderLoop";
import type { EngineRuntime, ViewMode } from "../types";

export type EngineContext = {
  scene: Scene;
  camera: PerspectiveCamera;
  orthoCamera: OrthographicCamera;
  renderer: WebGLRenderer;
};

export const initScene = (container: HTMLDivElement): EngineRuntime => {
  const scene = new Scene();
  scene.background = new Color(0x101722);

  const camera = createCamera(container);
  const orthoCamera = createOrthoCamera();
  const renderer = createRenderer(container);
  const controls = createControls(camera, renderer);
  const cubes: Mesh[] = [];
  let viewMode: ViewMode = "3d";

  const getActiveCamera = (): Camera => {
    return viewMode === "2d" ? orthoCamera : camera;
  };

  createLights(scene);
  setupGround(scene);
  const interaction = setupInteraction({
    scene,
    getCamera: getActiveCamera,
    isOrbitAvailable: () => viewMode === "3d",
    renderer,
    orbitControls: controls,
    cubes,
  });
  startRenderLoop(renderer, scene, getActiveCamera, () => {
    if (viewMode === "3d") {
      controls.update();
    }
    applyViewModeMaterials(cubes, viewMode === "2d");
  });
  const cleanupResize = setupResize(container, renderer, camera, orthoCamera);

  return {
    addCube: () => {
      const cube = addCubeToScene(scene, cubes);
      interaction.transformControls.attach(cube);
      applyViewModeMaterials(cubes, viewMode === "2d");
    },
    setViewMode: (mode: ViewMode) => {
      viewMode = mode;
      interaction.syncCamera();
      interaction.syncOrbit();
      applyViewModeMaterials(cubes, mode === "2d");
    },
    dispose: () => {
      cleanupResize();
      interaction.cleanup();
      controls.dispose();
      renderer.setAnimationLoop(null);
      container.removeChild(renderer.domElement);
      renderer.dispose();
    },
  };
};
