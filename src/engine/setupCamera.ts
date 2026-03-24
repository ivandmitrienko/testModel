import { PerspectiveCamera } from "three";

export const createCamera = (container: HTMLDivElement) => {
  const camera = new PerspectiveCamera(
    60,
    container.clientWidth / container.clientHeight,
    0.1,
    200,
  );

  camera.position.set(9, 8, 11);
  camera.lookAt(0, 1, 0);

  return camera;
};
