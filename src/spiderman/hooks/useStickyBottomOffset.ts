import { useEffect, useState, type RefObject } from 'react';

/**
 * Computes a negative sticky `top` offset for sections taller than 100vh
 * so the user can scroll through the entire section before it pins and
 * the next section slides over it.
 */
export function useStickyBottomOffset(ref: RefObject<HTMLElement | null>): number {
  const [stickyTop, setStickyTop] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const overflow = el.offsetHeight - window.innerHeight;
      setStickyTop(overflow > 0 ? -overflow : 0);
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener('resize', update, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [ref]);

  return stickyTop;
}
