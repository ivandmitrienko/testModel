import { Box3, Mesh, Vector3 } from "three";
import { axisOverlap } from "../helpers";
import { CUBE_SIZE } from "../constants";
import { FLOOR_Y } from "../setupGround";

const HALF_SIZE = CUBE_SIZE / 2;
const OVERLAP_EPS = 0.0001;
const MAX_COLLISION_SOLVER_STEPS = 6;

const tempBoxA = new Box3();
const tempBoxB = new Box3();
const tempCenterA = new Vector3();
const tempCenterB = new Vector3();

const getOverlapByAxis = (movingBox: Box3, staticBox: Box3) => {
  return {
    overlapX: axisOverlap(
      movingBox.min.x,
      movingBox.max.x,
      staticBox.min.x,
      staticBox.max.x,
    ),
    overlapY: axisOverlap(
      movingBox.min.y,
      movingBox.max.y,
      staticBox.min.y,
      staticBox.max.y,
    ),
    overlapZ: axisOverlap(
      movingBox.min.z,
      movingBox.max.z,
      staticBox.min.z,
      staticBox.max.z,
    ),
  };
};

const resolveAgainstStaticCube = (movingCube: Mesh, staticCube: Mesh) => {
  const movingBox = tempBoxA.setFromObject(movingCube);
  const staticBox = tempBoxB.setFromObject(staticCube);
  if (!movingBox.intersectsBox(staticBox)) {
    return false;
  }

  movingBox.getCenter(tempCenterA);
  staticBox.getCenter(tempCenterB);

  const { overlapX, overlapY, overlapZ } = getOverlapByAxis(movingBox, staticBox);
  if (overlapX <= 0 || overlapY <= 0 || overlapZ <= 0) {
    return false;
  }

  const horizontalOverlap =
    overlapX > OVERLAP_EPS && overlapZ > OVERLAP_EPS && overlapY > OVERLAP_EPS;
  const movingIsAbove = tempCenterA.y >= tempCenterB.y;
  if (horizontalOverlap && movingIsAbove) {
    movingCube.position.y = staticBox.max.y + HALF_SIZE;
    return true;
  }

  if (overlapX <= overlapZ) {
    const direction = tempCenterA.x >= tempCenterB.x ? 1 : -1;
    movingCube.position.x += (overlapX + OVERLAP_EPS) * direction;
  } else {
    const direction = tempCenterA.z >= tempCenterB.z ? 1 : -1;
    movingCube.position.z += (overlapZ + OVERLAP_EPS) * direction;
  }
  return true;
};

export const clampToFloorAndResolveCollisions = (
  movingCube: Mesh,
  cubes: Mesh[],
) => {
  movingCube.position.y = Math.max(movingCube.position.y, FLOOR_Y + HALF_SIZE);

  for (let i = 0; i < MAX_COLLISION_SOLVER_STEPS; i += 1) {
    let moved = false;
    for (const cube of cubes) {
      if (cube === movingCube) {
        continue;
      }
      moved = resolveAgainstStaticCube(movingCube, cube) || moved;
      movingCube.position.y = Math.max(movingCube.position.y, FLOOR_Y + HALF_SIZE);
    }
    if (!moved) {
      break;
    }
  }
};
