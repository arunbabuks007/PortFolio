import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion as Motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { HiArrowDown, HiArrowUpRight, HiMapPin, HiBriefcase, HiAcademicCap, HiLanguage } from 'react-icons/hi2';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin as SiLinkedin } from 'react-icons/fa6';
import { profile, biography, experience, education } from '../data/profile';
import { SplitReveal, Reveal, Tilt, Magnetic, CountUp, Scramble, EASE } from './fx';
import { ProtectedImage } from './protection';
import { usePrefersReducedMotion, scrollToId } from './hooks';

const HeroScene = lazy(() => import('./HeroScene'));

/** WebGL check, so phones/old GPUs fall back to the CSS glow instead of a blank box. */
function canWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch { return false; }
}

const ROLES = ['real-time IoT & SCADA systems', 'React & Node.js products', 'Spring Boot microservices', 'AI-powered Chrome extensions'];

function RoleTicker() {
  const reduced = usePrefersReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return undefined;
    const id = setInterval(() => setI((v) => (v + 1) % ROLES.length), 2600);
    return () => clearInterval(id);
  }, [reduced]);
  return (
    <span className="ticker" aria-live="polite">
      <Motion.span key={i} className="ticker-item" initial={{ y: '100%', opacity: 0, rotateX: -80 }}
        animate={{ y: 0, opacity: 1, rotateX: 0 }} transition={{ duration: 0.7, ease: EASE }}>
        {ROLES[i]}
      </Motion.span>
    </span>
  );
}

export function Hero({ ready, resume }) {
  const section = useRef(null);
  const [gl] = useState(() => typeof window !== 'undefined' && canWebGL());
  const [inView, setInView] = useState(true);
  const scrollRef = useRef(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  useEffect(() => scrollYProgress.on('change', (v) => { scrollRef.current = v; }), [scrollYProgress]);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0 });
    if (section.current) io.observe(section.current);
    return () => io.disconnect();
  }, []);

  const first = profile.name.split(' ')[0];
  const rest = profile.name.split(' ').slice(1).join(' ');
  const letters = (word, base) => word.split('').map((c, i) => (
    <Motion.span key={`${c}${i}`} className="hero-letter"
      initial={{ y: '115%', rotateX: -90, opacity: 0 }}
      animate={ready ? { y: '0%', rotateX: 0, opacity: 1 } : undefined}
      transition={{ duration: 1.1, ease: EASE, delay: base + i * 0.05 }}>{c === ' ' ? '\u00a0' : c}</Motion.span>
  ));

  return (
    <section id="home" ref={section} className="hero">
      <div className="hero-bg" aria-hidden="true"><div className="hero-grid" /><div className="hero-aurora" /></div>
      {gl && (
        <Suspense fallback={null}>
          <Motion.div className="hero-3d" initial={{ opacity: 0, scale: 0.92 }} animate={ready ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}>
            <HeroScene active={inView} scrollRef={scrollRef} />
          </Motion.div>
        </Suspense>
      )}
      <Motion.div className="hero-content container" style={{ y: textY, opacity: textOpacity }}>
        <Motion.p className="eyebrow" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}>
          <span className="live-dot" /> Software Engineer · Daacoworks Technologies
        </Motion.p>
        <h1 className="hero-title" aria-label={profile.name}>
          <span className="hero-line" aria-hidden="true">{letters(first, 0.25)}</span>
          <span className="hero-line hero-line-outline" aria-hidden="true">{letters(rest, 0.55)}</span>
        </h1>
        <Motion.p className="hero-sub" initial={{ opacity: 0, y: 24 }} animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, ease: EASE, delay: 0.95 }}>
          I build <RoleTicker /><br />— from MQTT streams and Redis caches to the pixels people click.
        </Motion.p>
        <Motion.div className="hero-cta" initial={{ opacity: 0, y: 24 }} animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, ease: EASE, delay: 1.1 }}>
          <Magnetic><a className="btn btn-primary" href="#projects" onClick={(e) => { e.preventDefault(); scrollToId('projects'); }}>
            See my work <HiArrowUpRight aria-hidden="true" /></a></Magnetic>
          <Magnetic><a className="btn btn-ghost" href={resume} download="Arun-Babu-KS-Resume.pdf">Download résumé</a></Magnetic>
          <div className="hero-socials">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><SiGithub /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><SiLinkedin /></a>
          </div>
        </Motion.div>
        <Motion.ul className="hero-stats" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined}
          transition={{ duration: 1, delay: 1.35 }}>
          <li><strong><CountUp to={7} suffix="+" /></strong><span>shipped products</span></li>
          <li><strong><CountUp to={4} /></strong><span>Chrome Web Store extensions</span></li>
          <li><strong><CountUp to={50} suffix="+" /></strong><span>tools & technologies</span></li>
        </Motion.ul>
      </Motion.div>
      <Motion.button type="button" className="scroll-cue" onClick={() => scrollToId('about')} aria-label="Scroll to About"
        initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ delay: 1.8 }}>
        <span>Scroll</span><HiArrowDown aria-hidden="true" />
      </Motion.button>
    </section>
  );
}

export function SectionHead({ index, kicker, title, accent }) {
  return (
    <header className="section-head">
      <Reveal><p className="kicker"><span>{index}</span> — <Scramble text={kicker} /></p></Reveal>
      <SplitReveal text={title} className="section-title" />
      {accent && <SplitReveal text={accent} className="section-title section-title-accent" delay={0.25} />}
    </header>
  );
}

export function About({ portrait, headshot }) {
  const [flipped, setFlipped] = useState(false);
  const facts = [
    [HiMapPin, profile.location],
    [HiBriefcase, `${experience[0].role} @ ${experience[0].company}`],
    [HiAcademicCap, `${education[0].degree}, ${education[0].field}`],
    [HiLanguage, 'Tamil · English'],
  ];
  return (
    <section id="about" className="section container">
      <SectionHead index="01" kicker="ABOUT ME" title="Engineer for systems" accent="that run live." />
      <div className="about-grid">
        <Reveal className="about-portrait-wrap">
          <Tilt className="about-portrait" max={12} glare={false}>
            {/* 3D flip card: headshot in front, blazer portrait on the back. Hover (or tap) to flip. */}
            <button type="button" className={`flip ${flipped ? 'is-flipped' : ''}`} onClick={() => setFlipped((v) => !v)}
              aria-label={flipped ? 'Show headshot' : 'Show second photo'} data-cursor>
              <span className="flip-inner">
                <span className="flip-face flip-front">
                  <ProtectedImage src={headshot} label={`Headshot of ${profile.name}`} className="about-img" />
                  <span className="holo" aria-hidden="true" />
                </span>
                <span className="flip-face flip-back">
                  <ProtectedImage src={portrait} label={`Portrait of ${profile.name}`} className="about-img" />
                  <span className="holo" aria-hidden="true" />
                </span>
              </span>
            </button>
            <div className="about-badge"><span className="live-dot" /> Open to opportunities</div>
            <div className="flip-hint" aria-hidden="true">↻ Hover to flip</div>
          </Tilt>
          <div className="orbit-ring" aria-hidden="true" />
        </Reveal>
        <div className="about-text">
          {biography.slice(0, 2).map((p, i) => <Reveal key={i} delay={i * 0.08}><p>{p}</p></Reveal>)}
          <ul className="facts">
            {facts.map(([Icon, label], i) => (
              <Reveal as="li" key={label} delay={0.1 + i * 0.06}><Icon aria-hidden="true" /> {label}</Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  return (
    <section id="experience" className="section container">
      <SectionHead index="02" kicker="EXPERIENCE" title="Where I've been" accent="shipping." />
      <div className="timeline" ref={ref}>
        <div className="timeline-track" aria-hidden="true"><Motion.div className="timeline-fill" style={{ scaleY: line }} /></div>
        {experience.map((job, i) => (
          <article className="timeline-item" key={job.company}>
            <Motion.span className="timeline-node" aria-hidden="true" initial={{ scale: 0 }} whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 14 }} />
            <Reveal delay={0.05} y={60}>
              <Tilt className="card job" max={4}>
                <div className="job-top">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="job-company">{job.company}</p>
                  </div>
                  <span className={`pill ${job.current ? 'pill-live' : ''}`}>{job.current && <span className="live-dot" />}{job.period}</span>
                </div>
                <p className="job-summary">{job.summary}</p>
                <ul className="job-points">
                  {job.contributions.map((c, k) => (
                    <Motion.li key={k} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }} transition={{ delay: 0.15 + k * 0.07, duration: 0.6, ease: EASE }}>{c}</Motion.li>
                  ))}
                </ul>
                <div className="chips">{job.technologies.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
              </Tilt>
            </Reveal>
            {i === 0 && <span className="sr-only">Current role</span>}
          </article>
        ))}
      </div>
    </section>
  );
}
