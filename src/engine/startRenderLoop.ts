import { Camera, Scene, WebGLRenderer } from "three";

export const startRenderLoop = (
  renderer: WebGLRenderer,
  scene: Scene,
  getCamera: () => Camera,
  onBeforeRender?: VoidFunction,
) => {
  renderer.setAnimationLoop(() => {
    onBeforeRender?.();
    renderer.render(scene, getCamera());
  });
};
