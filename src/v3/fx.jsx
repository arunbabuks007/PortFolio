import { useEffect, useRef, useState } from 'react';
import { motion as Motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { usePrefersReducedMotion, useMediaQuery } from './hooks';

const EASE = [0.22, 1, 0.36, 1];

/** Words rise out of a mask with a slight 3D tilt, one after another.
 *  The parent watches the viewport (the hidden words themselves are clipped, so they can't). */
export function SplitReveal({ text, as = 'h2', className = '', delay = 0, stagger = 0.045 }) {
  const reduced = usePrefersReducedMotion();
  const Tag = Motion[as] || Motion.h2;
  const words = text.split(' ');
  const parent = { hidden: {}, shown: { transition: { staggerChildren: stagger, delayChildren: delay } } };
  const child = {
    hidden: { y: '110%', rotateX: -70, opacity: 0 },
    shown: { y: '0%', rotateX: 0, opacity: 1, transition: { duration: 0.9, ease: EASE } },
  };
  return (
    <Tag className={`split ${className}`} aria-label={text} variants={parent}
      initial={reduced ? false : 'hidden'} whileInView="shown" viewport={{ once: true, amount: 0.3 }}>
      {words.map((w, i) => (
        <span className="split-mask" key={`${w}-${i}`} aria-hidden="true">
          <Motion.span className="split-word" variants={child}>{w}</Motion.span>{i < words.length - 1 ? '\u00a0' : ''}
        </span>
      ))}
    </Tag>
  );
}

/** Generic fade/slide-in for blocks. */
export function Reveal({ children, delay = 0, y = 40, className = '', as = 'div' }) {
  const reduced = usePrefersReducedMotion();
  const Comp = Motion[as] || Motion.div;
  return (
    <Comp
      className={className}
      initial={reduced ? false : { opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >{children}</Comp>
  );
}

/** 3D tilt that follows the pointer, with a moving glare highlight. */
export function Tilt({ children, className = '', max = 10, glare = true, ...rest }) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 180, damping: 18 });
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const active = fine && !reduced;

  const onMove = (e) => {
    if (!active) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => { px.set(0.5); py.set(0.5); };

  return (
    <Motion.div
      ref={ref}
      className={`tilt ${className}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={active ? { rotateX: rx, rotateY: ry, transformPerspective: 900 } : undefined}
      {...rest}
    >
      {children}
      {glare && active && (
        <Motion.span className="tilt-glare" aria-hidden="true" style={{ '--gx': gx, '--gy': gy }} />
      )}
    </Motion.div>
  );
}

/** Element drifts toward the cursor while hovered. */
export function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null);
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  const x = useSpring(0, { stiffness: 260, damping: 15 });
  const y = useSpring(0, { stiffness: 260, damping: 15 });
  if (!fine) return children;
  return (
    <Motion.span
      ref={ref}
      className="magnetic"
      style={{ x, y }}
      onPointerMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >{children}</Motion.span>
  );
}

/** Number that counts up when it enters the viewport. */
export function CountUp({ to, suffix = '', duration = 1.6 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) { setValue(to); return undefined; }
    let raf = 0; let start = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const tick = (t) => {
        if (!start) start = t;
        const p = Math.min(1, (t - start) / (duration * 1000));
        setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    if (ref.current) io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration, reduced]);
  return <span ref={ref}>{value}{suffix}</span>;
}

/** Text that scrambles through glyphs before settling (hover or mount). */
const GLYPHS = '!<>-_\\/[]{}=+*^?#01';
export function Scramble({ text, className = '' }) {
  const [out, setOut] = useState(text);
  const reduced = usePrefersReducedMotion();
  const run = () => {
    if (reduced) return;
    let frame = 0;
    const total = text.length * 2 + 8;
    const id = setInterval(() => {
      frame++;
      setOut(text.split('').map((c, i) => (c === ' ' || frame / 2 > i ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join(''));
      if (frame > total) { clearInterval(id); setOut(text); }
    }, 28);
  };
  return <span className={className} onPointerEnter={run}>{out}</span>;
}

export { EASE };
