export const randomInRange = (min: number, max: number) => {
  return min + Math.random() * (max - min);
};

export const clamp = (value: number, min: number, max: number) => {
  return Math.min(Math.max(value, min), max);
};

export const axisOverlap = (
  minA: number,
  maxA: number,
  minB: number,
  maxB: number,
) => {
  return Math.min(maxA, maxB) - Math.max(minA, minB);
};
