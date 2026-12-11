import { useState, useEffect } from 'react';

/**
 * Custom hook that tracks window size and returns whether the screen width is below the mobile threshold (700px).
 * Uses debouncing to minimize calculations.
 */
export function useWindowResize(threshold: number = 700, delay: number = 80): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < threshold;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let timeoutId: ReturnType<typeof setTimeout>;
    
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsMobile(window.innerWidth < threshold);
      }, delay);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, [threshold, delay]);

  return isMobile;
}
