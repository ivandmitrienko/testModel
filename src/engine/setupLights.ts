import { AmbientLight, DirectionalLight, Scene } from "three";

export const createLights = (scene: Scene) => {
  const ambientLight = new AmbientLight(0xffffff, 0.45);
  scene.add(ambientLight);

  const directionalLight = new DirectionalLight(0xffffff, 1.15);
  directionalLight.position.set(8, 12, 6);
  directionalLight.castShadow = true;
  directionalLight.receiveShadow = true;
  scene.add(directionalLight);
};
