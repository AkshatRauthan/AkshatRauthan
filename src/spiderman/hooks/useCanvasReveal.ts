import { useEffect, useRef, useState, useCallback, type MouseEvent, type TouchEvent } from 'react';
import { configureCanvasDpr, renderRevealTrail } from '../utils/canvas';

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

interface UseCanvasRevealProps {
  bottomImageSrc: string;
  topImageSrc: string;
  isUnmasked: boolean;
  brushMinRadius?: number;
  brushMaxFactor?: number;
  trailAlphaFactor?: number;
  topImageScale?: number;
  soundEnabled?: boolean;
  playWebSound?: (speed: number) => void;
}

interface UseCanvasRevealReturn {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  containerRef: React.RefObject<HTMLDivElement | null>;
  loading: boolean;
  aspectRatio: number;
  revealProgress: number;
  handleMouseMove: (e: MouseEvent<HTMLDivElement>) => void;
  handleTouchMove: (e: TouchEvent<HTMLDivElement>) => void;
  handleMouseEnter: (e: MouseEvent<HTMLDivElement>) => void;
  handleMouseLeave: () => void;
}

export function useCanvasReveal({
  bottomImageSrc,
  topImageSrc,
  isUnmasked,
  brushMinRadius = 30,
  brushMaxFactor = 50,
  trailAlphaFactor = 1.0,
  topImageScale = 0.95,
  soundEnabled = false,
  playWebSound,
}: UseCanvasRevealProps): UseCanvasRevealReturn {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offscreenCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [aspectRatio, setAspectRatio] = useState<number>(0.75);
  const [loading, setLoading] = useState(true);
  const [revealProgress, setRevealProgress] = useState(0);

  const targetX = useRef<number>(0);
  const targetY = useRef<number>(0);
  const smoothX = useRef<number>(0);
  const smoothY = useRef<number>(0);
  const isHovering = useRef<boolean>(false);
  const trail = useRef<TrailPoint[]>([]);

  const bottomImageRef = useRef<HTMLImageElement | null>(null);
  const topImageRef = useRef<HTMLImageElement | null>(null);

  // Load Images
  useEffect(() => {
    let active = true;
    const bottomImg = new Image();
    const topImg = new Image();

    const p1 = new Promise((resolve, reject) => {
      bottomImg.src = bottomImageSrc;
      bottomImg.onload = resolve;
      bottomImg.onerror = reject;
    });
    const p2 = new Promise((resolve, reject) => {
      topImg.src = topImageSrc;
      topImg.onload = resolve;
      topImg.onerror = reject;
    });

    Promise.all([p1, p2])
      .then(() => {
        if (active) {
          bottomImageRef.current = bottomImg;
          topImageRef.current = topImg;
          setAspectRatio(bottomImg.width / bottomImg.height);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Failed to load scratch canvas reveal images:", err);
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [bottomImageSrc, topImageSrc]);

  // Main animation frame loop
  useEffect(() => {
    if (loading || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const offscreenCanvas = document.createElement('canvas');
    const offCtx = offscreenCanvas.getContext('2d');
    if (!offCtx) return;
    offscreenCanvasRef.current = offscreenCanvas;

    const resizeCanvas = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      const w = rect?.width || 400;
      const h = rect?.height || 500;
      configureCanvasDpr(canvas, offscreenCanvas, ctx, offCtx, w, h);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let animationFrameId: number;

    const tick = () => {
      const w = canvas.width / (window.devicePixelRatio || 1);
      const h = canvas.height / (window.devicePixelRatio || 1);

      if (isHovering.current) {
        smoothX.current += (targetX.current - smoothX.current) * 0.13;
        smoothY.current += (targetY.current - smoothY.current) * 0.13;
        
        trail.current.push({ x: smoothX.current, y: smoothY.current, age: 0 });

        if (playWebSound && soundEnabled) {
          const speed = Math.hypot(targetX.current - smoothX.current, targetY.current - smoothY.current);
          if (speed > 15 && Math.random() < 0.18) {
            playWebSound(speed);
          }
        }
      } else {
        smoothX.current += (targetX.current - smoothX.current) * 0.06;
        smoothY.current += (targetY.current - smoothY.current) * 0.06;
      }

      // Age trail coordinates
      trail.current.forEach((pt) => pt.age++);
      
      // CRITICAL FIX: Prune expired trail points to prevent memory leak
      trail.current = trail.current.filter((pt) => pt.age < 68);

      // Compute progress
      const progress = Math.min(100, Math.floor(trail.current.length * 1.9));
      setRevealProgress(progress);

      // Composite and Draw
      renderRevealTrail(
        ctx,
        offCtx,
        offscreenCanvas,
        trail.current,
        bottomImageRef.current,
        topImageRef.current,
        w,
        h,
        isUnmasked,
        brushMinRadius,
        brushMaxFactor,
        trailAlphaFactor,
        topImageScale
      );

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [
    loading,
    isUnmasked,
    brushMinRadius,
    brushMaxFactor,
    trailAlphaFactor,
    topImageScale,
    soundEnabled,
    playWebSound,
  ]);

  const updateCoordinates = useCallback((clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    targetX.current = clientX - rect.left;
    targetY.current = clientY - rect.top;

    if (!isHovering.current) {
      isHovering.current = true;
      smoothX.current = targetX.current;
      smoothY.current = targetY.current;
    }
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    updateCoordinates(e.clientX, e.clientY);
  }, [updateCoordinates]);

  const handleTouchMove = useCallback((e: TouchEvent<HTMLDivElement>) => {
    const touches = 'touches' in e ? e.touches : [];
    if (touches.length === 0) return;
    const touch = touches[0];
    updateCoordinates(touch.clientX, touch.clientY);
  }, [updateCoordinates]);

  const handleMouseEnter = useCallback((e: MouseEvent<HTMLDivElement>) => {
    updateCoordinates(e.clientX, e.clientY);
    isHovering.current = true;
  }, [updateCoordinates]);

  const handleMouseLeave = useCallback(() => {
    isHovering.current = false;
  }, []);

  return {
    canvasRef,
    containerRef,
    loading,
    aspectRatio,
    revealProgress,
    handleMouseMove,
    handleTouchMove,
    handleMouseEnter,
    handleMouseLeave,
  };
}
