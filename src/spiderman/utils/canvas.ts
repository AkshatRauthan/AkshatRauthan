/**
 * Offscreen double-buffering, high-DPR scaling, and mask rendering utilities for unmasking canvas effects.
 */

/**
 * Fits and draws an HTMLImageElement using object-fit "contain" rules inside a canvas area.
 */
export const drawImageContain = (
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasW: number,
  canvasH: number,
  scale: number = 1,
  offsetYRatio: number = 0
): void => {
  const imgRatio = img.width / img.height;
  const canvasRatio = canvasW / canvasH;
  let dWidth = canvasW;
  let dHeight = canvasH;

  if (imgRatio > canvasRatio) {
    dHeight = canvasW / imgRatio;
  } else {
    dWidth = canvasH * imgRatio;
  }

  dWidth *= scale;
  dHeight *= scale;
  const dx = (canvasW - dWidth) / 2;
  const dy = (canvasH - dHeight) / 2 + canvasH * offsetYRatio;

  ctx.drawImage(img, 0, 0, img.width, img.height, dx, dy, dWidth, dHeight);
};

/**
 * Resolves DPR (Device Pixel Ratio) matching and resizes canvases without blur.
 */
export const configureCanvasDpr = (
  canvas: HTMLCanvasElement,
  offscreenCanvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  offCtx: CanvasRenderingContext2D,
  width: number,
  height: number
): void => {
  const dpr = window.devicePixelRatio || 1;
  
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  offscreenCanvas.width = width * dpr;
  offscreenCanvas.height = height * dpr;

  ctx.scale(dpr, dpr);
  offCtx.scale(dpr, dpr);
};

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

/**
 * Composites the double-buffered unmask trail onto the visible canvas context.
 */
export const renderRevealTrail = (
  ctx: CanvasRenderingContext2D,
  offCtx: CanvasRenderingContext2D,
  offscreenCanvas: HTMLCanvasElement,
  trail: TrailPoint[],
  bottomImg: HTMLImageElement | null,
  topImg: HTMLImageElement | null,
  w: number,
  h: number,
  isUnmasked: boolean,
  brushMinRadius: number = 30,
  brushMaxFactor: number = 50,
  trailAlphaFactor: number = 1.0,
  topImageScale: number = 0.95
): void => {
  ctx.clearRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'source-over';

  if (isUnmasked) {
    if (topImg) {
      drawImageContain(ctx, topImg, w, h, topImageScale, 0.02);
    }
  } else {
    if (bottomImg) {
      drawImageContain(ctx, bottomImg, w, h);
    }

    if (trail.length > 1 && topImg) {
      // 1. Clear offscreen context
      offCtx.clearRect(0, 0, w, h);
      offCtx.save();
      offCtx.lineJoin = 'round';
      offCtx.lineCap = 'round';

      // 2. Draw trail path in white on offscreen canvas
      for (let i = 1; i < trail.length; i++) {
        const p1 = trail[i - 1];
        const p2 = trail[i];
        const ratio = i / trail.length;
        const brushRadius = brushMinRadius + ratio * brushMaxFactor;
        const opacity = ratio * trailAlphaFactor;

        offCtx.beginPath();
        offCtx.globalAlpha = opacity;
        offCtx.lineWidth = brushRadius * 2;
        offCtx.strokeStyle = '#ffffff';
        offCtx.moveTo(p1.x, p1.y);
        offCtx.lineTo(p2.x, p2.y);
        offCtx.stroke();
      }
      offCtx.restore();

      // 3. Erase Spider-Man on visible canvas under the trail path
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      for (let i = 1; i < trail.length; i++) {
        const p1 = trail[i - 1];
        const p2 = trail[i];
        const ratio = i / trail.length;
        const brushRadius = brushMinRadius + ratio * brushMaxFactor;
        const opacity = ratio;

        ctx.beginPath();
        ctx.globalAlpha = opacity;
        ctx.lineWidth = brushRadius * 2;
        ctx.strokeStyle = '#ffffff';
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
      ctx.restore();

      // 4. Clip Peter Parker image to offscreen trail path (source-in operation)
      offCtx.save();
      offCtx.globalCompositeOperation = 'source-in';
      offCtx.globalAlpha = 1.0;
      drawImageContain(offCtx, topImg, w, h, topImageScale, 0.02);
      offCtx.restore();

      // 5. Draw masked buffer back to visible main canvas (source-over composition)
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(offscreenCanvas, 0, 0, w, h);
      ctx.restore();
    }
  }
};
