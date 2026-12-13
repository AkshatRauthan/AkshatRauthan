import { useEffect } from 'react';
import { useCanvasReveal } from '../hooks/useCanvasReveal';

interface RevealCanvasProps {
  isUnmasked: boolean;
  bottomImageSrc: string;
  topImageSrc: string;
  brushMinRadius?: number;
  brushMaxFactor?: number;
  trailAlphaFactor?: number;
  topImageScale?: number;
  soundEnabled?: boolean;
  playWebSound?: (speed: number) => void;
  onRevealProgress?: (progress: number) => void;
  onLoadingChange?: (loading: boolean) => void;
  className?: string;
  fillParent?: boolean;
}

/**
 * Reusable Canvas component that handles the scratch-reveal unmasking overlay.
 * Uses the `useCanvasReveal` hook to handle coordinate updates, preloading, and double-buffered compositing.
 */
export function RevealCanvas({
  isUnmasked,
  bottomImageSrc,
  topImageSrc,
  brushMinRadius = 30,
  brushMaxFactor = 50,
  trailAlphaFactor = 1.0,
  topImageScale = 0.95,
  soundEnabled = false,
  playWebSound,
  onRevealProgress,
  onLoadingChange,
  className = 'w-full h-full block',
  fillParent = false,
}: RevealCanvasProps) {
  const {
    canvasRef,
    containerRef,
    loading,
    aspectRatio,
    revealProgress,
    handleMouseMove,
    handleTouchMove,
    handleMouseEnter,
    handleMouseLeave,
  } = useCanvasReveal({
    bottomImageSrc,
    topImageSrc,
    isUnmasked,
    brushMinRadius,
    brushMaxFactor,
    trailAlphaFactor,
    topImageScale,
    soundEnabled,
    playWebSound,
  });

  // Bubble up loading state changes
  useEffect(() => {
    if (onLoadingChange) {
      onLoadingChange(loading);
    }
  }, [loading, onLoadingChange]);

  // Bubble up reveal progress updates
  useEffect(() => {
    if (onRevealProgress) {
      onRevealProgress(revealProgress);
    }
  }, [revealProgress, onRevealProgress]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchStart={handleTouchMove}
      className={fillParent ? "absolute inset-0 w-full h-full overflow-hidden" : "w-full h-full relative cursor-crosshair overflow-hidden"}
      style={fillParent ? { touchAction: 'none' } : { aspectRatio: aspectRatio, touchAction: 'none' }}
    >
      {loading && !fillParent && (
        <div className="absolute inset-0 flex items-center justify-center bg-transparent z-10">
          <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      <canvas ref={canvasRef} className={className} />
    </div>
  );
}
export default RevealCanvas;
