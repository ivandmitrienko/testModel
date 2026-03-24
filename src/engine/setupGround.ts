import {
  DoubleSide,
  GridHelper,
  Mesh,
  MeshPhongMaterial,
  PlaneGeometry,
  Scene,
} from "three";

export const FLOOR_Y = 0;

export const setupGround = (scene: Scene) => {
  const floor = new Mesh(
    new PlaneGeometry(60, 60),
    new MeshPhongMaterial({ color: 0x2e3744, side: DoubleSide }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = FLOOR_Y;
  scene.add(floor);

  const grid = new GridHelper(60, 60, 0x5d6977, 0x36404f);
  grid.position.y = FLOOR_Y + 0.001;
  scene.add(grid);
};
