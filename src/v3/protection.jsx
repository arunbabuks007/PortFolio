import { useEffect, useRef } from 'react';

/**
 * Image protection.
 * Honest limits: anything a browser can show can be photographed (screenshots, phone cameras),
 * and image URLs are reachable by a determined person. These layers stop the easy routes:
 * right-click "Save image", drag-to-desktop, "Open image in new tab", long-press save on phones,
 * Ctrl+S / Ctrl+P, and casual inspection. Images are drawn on <canvas> with a watermark, so there
 * is no <img> element to save at all.
 */
export function useSiteProtection() {
  useEffect(() => {
    const isMedia = (el) => el instanceof Element && !!el.closest('img, canvas, video, picture, [data-protected]');
    const onContext = (e) => { if (isMedia(e.target)) e.preventDefault(); };
    const onDrag = (e) => { if (isMedia(e.target)) e.preventDefault(); };
    const onKey = (e) => {
      const k = (e.key || '').toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      if (mod && (k === 's' || k === 'p' || k === 'u')) e.preventDefault();
      if (k === 'f12' || (mod && e.shiftKey && ['i', 'j', 'c'].includes(k))) e.preventDefault();
    };
    // Briefly blur media when a screenshot key is released (deterrent only).
    const onKeyUp = (e) => {
      if (e.key !== 'PrintScreen') return;
      document.documentElement.classList.add('shield-blur');
      window.setTimeout(() => document.documentElement.classList.remove('shield-blur'), 1600);
    };
    document.addEventListener('contextmenu', onContext);
    document.addEventListener('dragstart', onDrag);
    window.addEventListener('keydown', onKey);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      document.removeEventListener('contextmenu', onContext);
      document.removeEventListener('dragstart', onDrag);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);
}

/**
 * <canvas> image with a faint watermark. No <img> in the DOM, nothing to drag or "save as".
 * `fit` = 'cover' | 'contain'.
 */
export function ProtectedImage({ src, label, className = '', fit = 'cover', watermark = '© Arun Babu K S' }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !src) return undefined;
    let cancelled = false;
    const image = new Image();
    image.decoding = 'async';
    const draw = () => {
      if (cancelled) return;
      const box = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(box.width * dpr));
      const h = Math.max(1, Math.round(box.height * dpr));
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const r = fit === 'cover'
        ? Math.max(w / image.naturalWidth, h / image.naturalHeight)
        : Math.min(w / image.naturalWidth, h / image.naturalHeight);
      const iw = image.naturalWidth * r, ih = image.naturalHeight * r;
      ctx.clearRect(0, 0, w, h);
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(image, (w - iw) / 2, (h - ih) / 2, iw, ih);
      if (watermark) {
        ctx.save();
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = 'rgba(0,0,0,.75)';
        ctx.shadowBlur = 3 * dpr;
        ctx.font = `${Math.round(11 * dpr)}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'right';
        ctx.fillText(watermark, w - 10 * dpr, h - 10 * dpr);
        ctx.restore();
      }
    };
    image.onload = draw;
    image.src = src;
    const ro = new ResizeObserver(() => image.complete && image.naturalWidth && draw());
    ro.observe(canvas);
    return () => { cancelled = true; image.onload = null; ro.disconnect(); };
  }, [src, fit, watermark]);

  return (
    <span className={`protected ${className}`} data-protected>
      <canvas ref={ref} role="img" aria-label={label} />
      {/* transparent guard: long-press / right-click land here, not on the canvas */}
      <span className="protected-guard" aria-hidden="true" />
    </span>
  );
}
