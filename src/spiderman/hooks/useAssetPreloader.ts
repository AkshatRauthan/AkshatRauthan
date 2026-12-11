import { useState, useEffect, useRef } from 'react';

interface UseAssetPreloaderProps {
  images: string[];
  fonts?: string[];
  duration?: number;
  intervalTime?: number;
  onComplete?: () => void;
}

/**
 * Preloads images and fonts while driving a smooth 60fps eased 0 -> 100 progress counter.
 */
export function useAssetPreloader({
  images,
  fonts = [],
  duration = 2500,
  onComplete,
}: UseAssetPreloaderProps): number {
  const [progress, setProgress] = useState(0);

  const imagesKey = images.join(',');
  const fontsKey = fonts.join(',');

  const imagesRef = useRef(images);
  const fontsRef = useRef(fonts);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    imagesRef.current = images;
    fontsRef.current = fonts;
  }, [imagesKey, fontsKey, images, fonts]);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let loadedCount = 0;
    const currentImages = imagesRef.current;
    const currentFonts = fontsRef.current;
    const totalImages = currentImages.length;

    currentFonts.forEach((font) => {
      if (typeof document !== 'undefined' && document.fonts) {
        document.fonts.load(font).catch((err) => {
          console.warn(`Failed to preload font "${font}":`, err);
        });
      }
    });

    currentImages.forEach((src) => {
      const img = new Image();
      img.onload = () => {
        loadedCount++;
      };
      img.onerror = () => {
        loadedCount++;
      };
      img.src = src;
    });

    const startTime = performance.now();
    let rafId = 0;
    let doneTimeoutId = 0;
    let completed = false;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Smooth ease-in-out curve from 0 to 100
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const assetsReady = totalImages === 0 || loadedCount >= totalImages;

      const rawPct = Math.round(eased * 100);
      const nextProgress = assetsReady ? rawPct : Math.min(rawPct, 96);
      setProgress(nextProgress);

      if (t >= 1 && assetsReady) {
        if (!completed) {
          completed = true;
          setProgress(100);
          doneTimeoutId = window.setTimeout(() => {
            onCompleteRef.current?.();
          }, 180);
        }
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (doneTimeoutId) clearTimeout(doneTimeoutId);
    };
  }, [imagesKey, fontsKey, duration]);

  return progress;
}
