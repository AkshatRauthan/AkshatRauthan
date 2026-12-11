import { useRef, useCallback, type MouseEvent, type TouchEvent } from 'react';

export interface Point {
  x: number;
  y: number;
}

export interface UseMousePositionReturn {
  mousePos: React.MutableRefObject<Point>;
  isHovering: React.MutableRefObject<boolean>;
  handleMouseMove: (e: MouseEvent | globalThis.MouseEvent) => void;
  handleTouchMove: (e: TouchEvent | globalThis.TouchEvent) => void;
  handleMouseEnter: (e: MouseEvent) => void;
  handleMouseLeave: () => void;
  handleTouchStart: (e: TouchEvent) => void;
  handleTouchEnd: () => void;
  updateCoordinates: (clientX: number, clientY: number, containerElement: HTMLElement | null) => void;
}

/**
 * Custom hook to track mouse and touch positions relative to a container element.
 * Updates are stored in refs to prevent triggering React re-renders on every cursor movement,
 * providing optimal performance for canvas rendering loops.
 */
export function useMousePosition(containerRef: React.RefObject<HTMLElement | null>): UseMousePositionReturn {
  const mousePos = useRef<Point>({ x: 0, y: 0 });
  const isHovering = useRef<boolean>(false);

  const updateCoordinates = useCallback((clientX: number, clientY: number, container: HTMLElement | null) => {
    if (!container) return;
    const rect = container.getBoundingClientRect();
    mousePos.current = {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
    isHovering.current = true;
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent | globalThis.MouseEvent) => {
    updateCoordinates(e.clientX, e.clientY, containerRef.current);
  }, [containerRef, updateCoordinates]);

  const handleTouchMove = useCallback((e: TouchEvent | globalThis.TouchEvent) => {
    const touches = 'touches' in e ? e.touches : [];
    if (touches.length === 0) return;
    const touch = touches[0];
    updateCoordinates(touch.clientX, touch.clientY, containerRef.current);
  }, [containerRef, updateCoordinates]);

  const handleMouseEnter = useCallback((e: MouseEvent) => {
    updateCoordinates(e.clientX, e.clientY, containerRef.current);
    isHovering.current = true;
  }, [containerRef, updateCoordinates]);

  const handleMouseLeave = useCallback(() => {
    isHovering.current = false;
  }, []);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    const touches = 'touches' in e ? e.touches : [];
    if (touches.length === 0) return;
    const touch = touches[0];
    updateCoordinates(touch.clientX, touch.clientY, containerRef.current);
    isHovering.current = true;
  }, [containerRef, updateCoordinates]);

  const handleTouchEnd = useCallback(() => {
    isHovering.current = false;
  }, []);

  return {
    mousePos,
    isHovering,
    handleMouseMove,
    handleTouchMove,
    handleMouseEnter,
    handleMouseLeave,
    handleTouchStart,
    handleTouchEnd,
    updateCoordinates,
  };
}
