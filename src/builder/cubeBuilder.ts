import { BoxGeometry, Color, Mesh, MeshPhongMaterial } from "three";
import { CUBE_SIZE } from "../engine/constants";

export const createCube = () => {
  const hue = Math.random();
  const color = new Color().setHSL(hue, 0.65, 0.56);

  return new Mesh(
    new BoxGeometry(CUBE_SIZE, CUBE_SIZE, CUBE_SIZE),
    new MeshPhongMaterial({ color }),
  );
};
