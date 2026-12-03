import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion as Motion, useScroll, useSpring } from 'framer-motion';
import { useActiveSection, useMediaQuery, usePrefersReducedMotion, scrollToId } from './hooks';
import { profile } from '../data/profile';
import { EASE } from './fx';

/* ───────── Preloader: counts to 100, then wipes away ───────── */
export function Preloader({ onDone }) {
  const reduced = usePrefersReducedMotion();
  const [n, setN] = useState(0);
  const [show, setShow] = useState(true);
  useEffect(() => {
    if (reduced) { setShow(false); onDone(); return undefined; }
    let raf = 0; let start = 0;
    const tick = (t) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / 1500);
      setN(Math.round(100 * (1 - Math.pow(1 - p, 2.4))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setShow(false), 180);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, onDone]);
  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <Motion.div className="preloader" role="status" aria-label="Loading"
          exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.85, ease: EASE }}>
          <div className="preloader-name">
            {profile.name.split('').map((c, i) => (
              <Motion.span key={i} initial={{ y: '120%' }} animate={{ y: 0 }}
                transition={{ delay: 0.04 * i, duration: 0.7, ease: EASE }}>{c === ' ' ? ' ' : c}</Motion.span>
            ))}
          </div>
          <div className="preloader-bar"><span style={{ transform: `scaleX(${n / 100})` }} /></div>
          <div className="preloader-count">{String(n).padStart(3, '0')}</div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}

/* ───────── Custom cursor: dot + lagging ring that grows over links ───────── */
export function Cursor() {
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduced = usePrefersReducedMotion();
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    if (!fine || reduced) return undefined;
    document.documentElement.classList.add('has-cursor');
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0;
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      document.documentElement.classList.add('cursor-moved');
      const hot = e.target instanceof Element && e.target.closest('a, button, [data-cursor], input, textarea');
      ring.current?.classList.toggle('is-hot', !!hot);
    };
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const down = () => ring.current?.classList.add('is-down');
    const up = () => ring.current?.classList.remove('is-down');
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    raf = requestAnimationFrame(loop);
    return () => {
      document.documentElement.classList.remove('has-cursor', 'cursor-moved');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      cancelAnimationFrame(raf);
    };
  }, [fine, reduced]);
  if (!fine || reduced) return null;
  return (<><div className="cursor-dot" ref={dot} aria-hidden="true" /><div className="cursor-ring" ref={ring} aria-hidden="true" /></>);
}

/* ───────── Floating glass nav with sliding active pill + scroll progress ───────── */
const LINKS = [['about', 'About'], ['experience', 'Experience'], ['projects', 'Projects'], ['skills', 'Skills'], ['contact', 'Contact']];
const IDS = ['home', ...LINKS.map(([id]) => id)];

export function Nav({ resume, onReturn }) {
  const active = useActiveSection(IDS);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [open, setOpen] = useState(false);
  const go = (id) => (e) => { e.preventDefault(); setOpen(false); scrollToId(id); };
  return (
    <>
      <Motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <Motion.header className="nav" initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}>
        <a href="#home" className="nav-logo" onClick={go('home')} aria-label="Back to top">
          <span className="nav-logo-mark">AB</span><span className="nav-logo-text">Arun Babu</span>
        </a>
        <nav aria-label="Sections" className={`nav-links ${open ? 'is-open' : ''}`}>
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={go(id)} className={active === id ? 'is-active' : ''}
              aria-current={active === id ? 'true' : undefined}>
              {active === id && <Motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span className="nav-label">{label}</span>
            </a>
          ))}
        </nav>
        {onReturn && (
          <button type="button" className="btn btn-sm btn-ghost nav-back" onClick={onReturn} title="Back to the classic portfolio">
            ← Classic
          </button>
        )}
        <a className="btn btn-sm btn-glow" href={resume} download="Arun-Babu-KS-Resume.pdf">Resume</a>
        <button type="button" className="nav-burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </Motion.header>
    </>
  );
}
