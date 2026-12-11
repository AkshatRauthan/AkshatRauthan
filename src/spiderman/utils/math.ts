/**
 * General math and geometry utilities for the Spider-Man portfolio page.
 */

/**
 * Calculates linear interpolation (LERP) between two numbers.
 */
export const lerp = (start: number, end: number, amt: number): number => {
  return (1 - amt) * start + amt * end;
};

/**
 * Computes Euclidean distance between two points.
 */
export const getDistance = (x1: number, y1: number, x2: number, y2: number): number => {
  return Math.hypot(x2 - x1, y2 - y1);
};

/**
 * Computes angle in radians between two points.
 */
export const getAngle = (x1: number, y1: number, x2: number, y2: number): number => {
  return Math.atan2(x2 - x1, y2 - y1);
};

/**
 * Converts radians to degrees.
 */
export const radToDeg = (rad: number): number => {
  return rad * (180 / Math.PI);
};

/**
 * Calculates skew and arched positioning for characters in the Spider-Man logo.
 */
export interface ArchedCharStyle {
  translateY: number;
  scaleY: number;
  scaleX: number;
  rotate: number;
}

export const calculateLogoCharStyle = (index: number, length: number): ArchedCharStyle => {
  const middle = (length - 1) / 2;
  const diff = index - middle;
  const normalized = middle === 0 ? 0 : diff / middle;

  const translateY = -10 * (1 - normalized * normalized);
  const scaleY = 0.9 + 0.35 * (normalized * normalized);
  const scaleX = 0.95 + 0.15 * (normalized * normalized);
  const rotate = normalized * 6;

  return {
    translateY,
    scaleY,
    scaleX,
    rotate,
  };
};
