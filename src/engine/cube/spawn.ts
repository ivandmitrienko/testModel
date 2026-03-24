import { Box3, Mesh, MeshPhongMaterial, Scene, Vector3 } from "three";
import { createCube } from "../../builder";
import { CUBE_SIZE } from "../constants";
import { randomInRange } from "../helpers";
import { FLOOR_Y } from "../setupGround";

const HALF_SIZE = CUBE_SIZE / 2;
const SPAWN_RANGE = 8;
const MAX_SPAWN_ATTEMPTS = 80;

const tempBox = new Box3();

const getCubeBoxAtPosition = (x: number, z: number) => {
  return new Box3(
    new Vector3(x - HALF_SIZE, FLOOR_Y, z - HALF_SIZE),
    new Vector3(x + HALF_SIZE, FLOOR_Y + CUBE_SIZE, z + HALF_SIZE),
  );
};

const isCollidingWithAnyCube = (candidate: Box3, cubes: Mesh[]) => {
  return cubes.some((cube) => tempBox.setFromObject(cube).intersectsBox(candidate));
};

const getRandomSpawnXZ = () => {
  return {
    x: randomInRange(-SPAWN_RANGE, SPAWN_RANGE),
    z: randomInRange(-SPAWN_RANGE, SPAWN_RANGE),
  };
};

const getFallbackSpawnPosition = (cubes: Mesh[]) => {
  const offset = cubes.length * (CUBE_SIZE + 0.1);
  return new Vector3(-SPAWN_RANGE + offset, FLOOR_Y + HALF_SIZE, -SPAWN_RANGE);
};

export const findSpawnPosition = (cubes: Mesh[]) => {
  for (let i = 0; i < MAX_SPAWN_ATTEMPTS; i += 1) {
    const { x, z } = getRandomSpawnXZ();
    const candidateBox = getCubeBoxAtPosition(x, z);
    if (!isCollidingWithAnyCube(candidateBox, cubes)) {
      return new Vector3(x, FLOOR_Y + HALF_SIZE, z);
    }
  }
  return getFallbackSpawnPosition(cubes);
};

export const addCubeToScene = (scene: Scene, cubes: Mesh[]) => {
  const cube = createCube();
  cube.userData.baseColor = (cube.material as MeshPhongMaterial).color.getHex();
  cube.position.copy(findSpawnPosition(cubes));
  scene.add(cube);
  cubes.push(cube);
  return cube;
};
