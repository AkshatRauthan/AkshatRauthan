/**
 * Verlet integration and physics constraint solver modules for Hanging Spider-Man.
 */

export interface Particle {
  x: number;
  y: number;
  oldX: number;
  oldY: number;
}

/**
 * Updates a particle's coordinates using Verlet integration.
 */
export const integrateVerlet = (
  p: Particle,
  friction: number,
  gravity: number
): void => {
  const tempX = p.x;
  const tempY = p.y;
  const vx = (p.x - p.oldX) * friction;
  const vy = (p.y - p.oldY) * friction;
  
  p.oldX = tempX;
  p.oldY = tempY;
  
  p.x += vx;
  p.y += vy + gravity;
};

/**
 * Applies mouse repulsion swing forces to a particle when inside the repulsion threshold.
 */
export const applyCursorRepulsion = (
  p: Particle,
  mx: number,
  my: number,
  repelRadius: number,
  repelForceFactor: number
): void => {
  const dx = p.x - mx;
  const dy = p.y - my;
  const dist = Math.sqrt(dx * dx + dy * dy);
  
  if (dist < repelRadius) {
    const force = (repelRadius - dist) / repelRadius;
    p.x += (dx / (dist || 1)) * repelForceFactor * force;
    p.y += (dy / (dist || 1)) * repelForceFactor * force;
  }
};

/**
 * Constrains the chain of particles to maintain their segments' length constraints.
 * Performs relaxation iterations.
 */
export const satisfyConstraints = (
  particles: Particle[],
  centerX: number,
  segmentLength: number,
  iterations: number = 8
): void => {
  const N = particles.length;
  if (N === 0) return;

  for (let iter = 0; iter < iterations; iter++) {
    // Pin first node to the top anchor center
    particles[0].x = centerX;
    particles[0].y = 0;

    for (let i = 0; i < N - 1; i++) {
      const p1 = particles[i];
      const p2 = particles[i + 1];
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const diff = segmentLength - dist;
      
      // Pull/push factor (50% each side, or 100% on the secondary node if it's the anchor link)
      const percent = (diff / (dist || 1)) * 0.5;
      const offsetX = dx * percent;
      const offsetY = dy * percent;

      if (i === 0) {
        // Anchor is fixed, so offset is fully absorbed by the secondary node
        p2.x += offsetX * 2;
        p2.y += offsetY * 2;
      } else {
        p1.x -= offsetX;
        p1.y -= offsetY;
        p2.x += offsetX;
        p2.y += offsetY;
      }
    }
  }
};

/**
 * Collides a particle against a ground boundary limit.
 * Returns true if a collision was resolved.
 */
export const checkGroundBounds = (p: Particle, groundY: number): boolean => {
  if (p.y >= groundY) {
    p.y = groundY;
    p.oldY = groundY;
    return true;
  }
  return false;
};
