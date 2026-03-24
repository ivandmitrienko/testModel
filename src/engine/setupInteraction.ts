import { Camera, Mesh, Raycaster, Scene, Vector2, WebGLRenderer } from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { TransformControls } from "three/examples/jsm/controls/TransformControls.js";
import { clampToFloorAndResolveCollisions } from "./cube";

interface SetupInteractionParams {
  scene: Scene;
  getCamera: () => Camera;
  isOrbitAvailable: () => boolean;
  renderer: WebGLRenderer;
  orbitControls: OrbitControls;
  cubes: Mesh[];
}

interface InteractionRuntime {
  transformControls: TransformControls;
  syncCamera: VoidFunction;
  syncOrbit: VoidFunction;
  cleanup: VoidFunction;
}

export const setupInteraction = ({
  scene,
  getCamera,
  isOrbitAvailable,
  renderer,
  orbitControls,
  cubes,
}: SetupInteractionParams): InteractionRuntime => {
  const raycaster = new Raycaster();
  const pointer = new Vector2();
  const initialCamera = getCamera();
  const transformControls = new TransformControls(
    initialCamera,
    renderer.domElement,
  );
  const transformControlsHelper = transformControls.getHelper();
  let isSelectionPointerDown = false;
  let isDragging = false;

  const syncOrbitState = () => {
    orbitControls.enabled =
      isOrbitAvailable() && !(isSelectionPointerDown || isDragging);
  };
  const syncTransformCamera = () => {
    transformControls.camera = getCamera();
  };

  transformControls.setMode("translate");
  transformControls.setSize(0.9);
  scene.add(transformControlsHelper);

  const onPointerDown = (event: PointerEvent) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, getCamera());
    const hit = raycaster.intersectObjects(cubes, false)[0];

    if (hit?.object instanceof Mesh) {
      transformControls.attach(hit.object);
      isSelectionPointerDown = true;
      syncOrbitState();
    } else {
      transformControls.detach();
      isSelectionPointerDown = false;
      syncOrbitState();
    }
  };

  const onDraggingChanged = (event: { value: unknown }) => {
    isDragging = event.value === true;
    syncOrbitState();
  };

  const onObjectChange = () => {
    if (!(transformControls.object instanceof Mesh)) {
      return;
    }
    clampToFloorAndResolveCollisions(transformControls.object, cubes);
  };

  const onPointerUp = () => {
    isSelectionPointerDown = false;
    syncOrbitState();
  };

  renderer.domElement.addEventListener("pointerdown", onPointerDown);
  renderer.domElement.addEventListener("pointerup", onPointerUp);
  renderer.domElement.addEventListener("pointercancel", onPointerUp);
  transformControls.addEventListener("dragging-changed", onDraggingChanged);
  transformControls.addEventListener("objectChange", onObjectChange);

  return {
    transformControls,
    syncCamera: syncTransformCamera,
    syncOrbit: syncOrbitState,
    cleanup: () => {
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointercancel", onPointerUp);
      transformControls.removeEventListener(
        "dragging-changed",
        onDraggingChanged,
      );
      transformControls.removeEventListener("objectChange", onObjectChange);
      transformControls.detach();
      scene.remove(transformControlsHelper);
      transformControls.dispose();
    },
  };
};
