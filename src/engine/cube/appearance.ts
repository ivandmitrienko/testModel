import { Box3, Mesh, MeshPhongMaterial } from "three";
import { axisOverlap } from "../helpers";

const OVERLAP_EPS = 0.0001;
const STACK_HIGHLIGHT_COLOR = 0xff4d5b;

const tempBoxA = new Box3();
const tempBoxB = new Box3();

const hasPlanOverlap = (a: Box3, b: Box3) => {
  const overlapX = axisOverlap(a.min.x, a.max.x, b.min.x, b.max.x);
  const overlapZ = axisOverlap(a.min.z, a.max.z, b.min.z, b.max.z);
  return overlapX > OVERLAP_EPS && overlapZ > OVERLAP_EPS;
};

export const getOverlappingCubesOnPlan = (cubes: Mesh[]) => {
  const overlaps = new Set<Mesh>();
  for (let i = 0; i < cubes.length; i += 1) {
    const a = cubes[i];
    const boxA = tempBoxA.setFromObject(a);
    for (let j = i + 1; j < cubes.length; j += 1) {
      const b = cubes[j];
      const boxB = tempBoxB.setFromObject(b);
      if (hasPlanOverlap(boxA, boxB)) {
        overlaps.add(a);
        overlaps.add(b);
      }
    }
  }
  return overlaps;
};

export const applyViewModeMaterials = (cubes: Mesh[], is2DMode: boolean) => {
  const overlaps = is2DMode ? getOverlappingCubesOnPlan(cubes) : new Set<Mesh>();
  for (const cube of cubes) {
    if (!(cube.material instanceof MeshPhongMaterial)) {
      continue;
    }
    const baseColor = cube.userData.baseColor as number | undefined;
    if (baseColor === undefined) {
      continue;
    }
    cube.material.transparent = is2DMode;
    cube.material.opacity = is2DMode ? 0.9 : 1;
    cube.material.wireframe = false;
    cube.material.color.set(overlaps.has(cube) ? STACK_HIGHLIGHT_COLOR : baseColor);
  }
};
