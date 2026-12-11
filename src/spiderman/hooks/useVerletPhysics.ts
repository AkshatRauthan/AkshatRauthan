import { useEffect, useRef, useState, useCallback, type MouseEvent, type TouchEvent } from 'react';
import { type Particle, integrateVerlet, satisfyConstraints, applyCursorRepulsion, checkGroundBounds } from '../utils/physics';

interface UseVerletPhysicsProps {
  numParticles?: number;
  width: number;
  height: number;
  spideyHeight: number;
  spideyWebOffset: number;
  isMobile: boolean;
  isInView: boolean;
  onTick?: (particles: Particle[]) => void;
}

interface UseVerletPhysicsReturn {
  particlesRef: React.MutableRefObject<Particle[]>;
  isDragging: boolean;
  setIsDragging: (val: boolean) => void;
  isDraggingRef: React.MutableRefObject<boolean>;
  dragOffsetX: React.MutableRefObject<number>;
  dragOffsetY: React.MutableRefObject<number>;
  isTouchingGroundRef: React.MutableRefObject<boolean>;
  mousePos: React.MutableRefObject<{ x: number; y: number }>;
  isHovered: React.MutableRefObject<boolean>;
  centerX: number;
  handleMouseMove: (e: MouseEvent<HTMLDivElement>) => void;
  handleTouchMove: (e: TouchEvent<HTMLDivElement>) => void;
  handleMouseEnter: (e: MouseEvent<HTMLDivElement>) => void;
  handleMouseLeave: () => void;
  handleTouchStart: (e: TouchEvent<HTMLDivElement>) => void;
  handleTouchEnd: () => void;
  handleSpideyMouseDown: (e: MouseEvent) => void;
  handleSpideyTouchStart: (e: TouchEvent) => void;
}

export function useVerletPhysics({
  numParticles = 22,
  width,
  height,
  spideyHeight,
  spideyWebOffset,
  isMobile,
  isInView,
  onTick,
}: UseVerletPhysicsProps): UseVerletPhysicsReturn {
  const centerX = width / 2;
  const particlesRef = useRef<Particle[]>([]);
  const currentL = useRef(0);

  const isDraggingRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragOffsetX = useRef(0);
  const dragOffsetY = useRef(0);
  const isTouchingGroundRef = useRef(false);

  const isHovered = useRef(false);
  const mousePos = useRef({ x: 0, y: 0 });
  const containerElementRef = useRef<HTMLElement | null>(null);

  // Initialize particles and handle resizing / repositioning anchor
  useEffect(() => {
    if (particlesRef.current.length === 0) {
      const arr: Particle[] = [];
      for (let i = 0; i < numParticles; i++) {
        arr.push({ x: centerX, y: 0, oldX: centerX, oldY: 0 });
      }
      particlesRef.current = arr;
    } else {
      particlesRef.current.forEach((p) => {
        p.x = centerX;
        p.oldX = centerX;
      });
    }
  }, [centerX, numParticles]);

  // Global mouse release events
  useEffect(() => {
    const handleGlobalRelease = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        setIsDragging(false);
      }
    };
    window.addEventListener('mouseup', handleGlobalRelease);
    window.addEventListener('touchend', handleGlobalRelease);
    return () => {
      window.removeEventListener('mouseup', handleGlobalRelease);
      window.removeEventListener('touchend', handleGlobalRelease);
    };
  }, []);

  // Global cursor coordinates updates
  useEffect(() => {
    const handleGlobalMove = (e: globalThis.MouseEvent) => {
      if (!isDraggingRef.current || !containerElementRef.current) return;
      const rect = containerElementRef.current.getBoundingClientRect();
      mousePos.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };
    const handleGlobalTouchMove = (e: globalThis.TouchEvent) => {
      if (!isDraggingRef.current || !containerElementRef.current) return;
      const touches = e.touches || [];
      if (touches.length === 0) return;
      const touch = touches[0];
      const rect = containerElementRef.current.getBoundingClientRect();
      mousePos.current = {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      };
    };
    window.addEventListener('mousemove', handleGlobalMove);
    window.addEventListener('touchmove', handleGlobalTouchMove);
    return () => {
      window.removeEventListener('mousemove', handleGlobalMove);
      window.removeEventListener('touchmove', handleGlobalTouchMove);
    };
  }, []);

  // Main Verlet frame loop ticker
  useEffect(() => {
    let frameId: number;
    const friction = 0.982;

    const tick = () => {
      const particles = particlesRef.current;
      if (particles.length === 0) {
        frameId = requestAnimationFrame(tick);
        return;
      }

      // Calculate target segment length L dynamically
      const targetL = isInView ? (isMobile ? 10 : 15) : 0;
      if (isDraggingRef.current) {
        const pSpidey = particles[numParticles - 1];
        const dx = pSpidey.x - centerX;
        const dy = pSpidey.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const defaultTotalL = (numParticles - 1) * targetL;
        currentL.current = dist > defaultTotalL ? dist / (numParticles - 1) : targetL;
      } else {
        currentL.current += (targetL - currentL.current) * 0.065;
      }

      const gravity = isInView ? 0.08 : 0;
      const spideyGravity = isInView ? 0.6 : 0;
      const repelRadius = isMobile ? 90 : 130;
      const repelForceFactor = isMobile ? 2.5 : 4.2;
      const mx = mousePos.current.x;
      const my = mousePos.current.y;
      const groundY = height - spideyHeight + spideyWebOffset + 10;
      let touchingGround = false;

      // 1. Verlet integration updates
      for (let i = 1; i < numParticles; i++) {
        const p = particles[i];
        const g = i === numParticles - 1 ? spideyGravity : gravity;
        integrateVerlet(p, friction, g);

        // 2. Cursor repulsion forces
        const disableSwing = isTouchingGroundRef.current;
        if (isHovered.current && !disableSwing && !isDraggingRef.current) {
          const pSpidey = particles[numParticles - 1];
          const dxSpidey = pSpidey.x - mx;
          const dySpidey = pSpidey.y - my;
          const distToSpidey = Math.sqrt(dxSpidey * dxSpidey + dySpidey * dySpidey);
          
          let factor = 1;
          if (distToSpidey < 150) {
            factor = Math.max(0, (distToSpidey - 40) / 110); // scale down to 0 as mouse gets close
          }
          
          if (factor > 0) {
            applyCursorRepulsion(p, mx, my, repelRadius, repelForceFactor * factor);
          }
        }
      }

      // 3. User drag updates
      if (isDraggingRef.current) {
        const pSpidey = particles[numParticles - 1];
        const targetXPos = mousePos.current.x - dragOffsetX.current;
        const targetYPos = mousePos.current.y - dragOffsetY.current;
        pSpidey.x = targetXPos;
        pSpidey.y = targetYPos;
        pSpidey.oldX = targetXPos;
        pSpidey.oldY = targetYPos;
      }

      // 4. Ground bounds collision resolution
      const pSpidey = particles[numParticles - 1];
      if (checkGroundBounds(pSpidey, groundY)) {
        touchingGround = true;
      }
      isTouchingGroundRef.current = touchingGround;

      // 5. Relaxation constraints iteration steps
      satisfyConstraints(particles, centerX, currentL.current, 8);

      // Trigger tick callback for rendering
      if (onTick) {
        onTick(particles);
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, centerX, spideyHeight, isMobile, height, spideyWebOffset, numParticles, onTick]);

  // Mouse element relative offset helper
  const getRelativePosition = useCallback((clientX: number, clientY: number, currentTarget: HTMLElement) => {
    const rect = currentTarget.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    containerElementRef.current = e.currentTarget;
    mousePos.current = getRelativePosition(e.clientX, e.clientY, e.currentTarget);
    isHovered.current = true;
  }, [getRelativePosition]);

  const handleMouseEnter = useCallback((e: MouseEvent<HTMLDivElement>) => {
    containerElementRef.current = e.currentTarget;
    mousePos.current = getRelativePosition(e.clientX, e.clientY, e.currentTarget);
    isHovered.current = true;
  }, [getRelativePosition]);

  const handleMouseLeave = useCallback(() => {
    isHovered.current = false;
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent<HTMLDivElement>) => {
    containerElementRef.current = e.currentTarget;
    const touches = e.touches || [];
    if (touches.length === 0) return;
    mousePos.current = getRelativePosition(touches[0].clientX, touches[0].clientY, e.currentTarget);
    isHovered.current = true;
  }, [getRelativePosition]);

  const handleTouchStart = useCallback((e: TouchEvent<HTMLDivElement>) => {
    containerElementRef.current = e.currentTarget;
    const touches = e.touches || [];
    if (touches.length === 0) return;
    mousePos.current = getRelativePosition(touches[0].clientX, touches[0].clientY, e.currentTarget);
    isHovered.current = true;
  }, [getRelativePosition]);

  const handleTouchEnd = useCallback(() => {
    isHovered.current = false;
  }, []);

  // Spiderman drag start handlers
  const handleSpideyMouseDown = useCallback((e: MouseEvent) => {
    e.preventDefault();
    const currentTarget = e.currentTarget.parentElement;
    if (currentTarget) {
      containerElementRef.current = currentTarget;
      if (particlesRef.current.length > 0) {
        const rect = currentTarget.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const pSpidey = particlesRef.current[numParticles - 1];
        dragOffsetX.current = mx - pSpidey.x;
        dragOffsetY.current = my - pSpidey.y;
        
        // Update mousePos globally in client space
        mousePos.current = { x: e.clientX, y: e.clientY };
      }
    }
    isDraggingRef.current = true;
    setIsDragging(true);
  }, [numParticles]);

  const handleSpideyTouchStart = useCallback((e: TouchEvent) => {
    const currentTarget = e.currentTarget.parentElement;
    const touches = e.touches || [];
    if (currentTarget) {
      containerElementRef.current = currentTarget;
      if (touches.length > 0 && particlesRef.current.length > 0) {
        const touch = touches[0];
        const rect = currentTarget.getBoundingClientRect();
        const mx = touch.clientX - rect.left;
        const my = touch.clientY - rect.top;
        const pSpidey = particlesRef.current[numParticles - 1];
        dragOffsetX.current = mx - pSpidey.x;
        dragOffsetY.current = my - pSpidey.y;
        
        // Update mousePos globally in client space
        mousePos.current = { x: touch.clientX, y: touch.clientY };
      }
    }
    isDraggingRef.current = true;
    setIsDragging(true);
  }, [numParticles]);

  return {
    particlesRef,
    isDragging,
    setIsDragging,
    isDraggingRef,
    dragOffsetX,
    dragOffsetY,
    isTouchingGroundRef,
    mousePos,
    isHovered,
    centerX,
    handleMouseMove,
    handleTouchMove,
    handleMouseEnter,
    handleMouseLeave,
    handleTouchStart,
    handleTouchEnd,
    handleSpideyMouseDown,
    handleSpideyTouchStart,
  };
}
