import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion as Motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { HiArrowUpRight, HiCheck, HiClipboard, HiPaperAirplane, HiArrowUp } from 'react-icons/hi2';
import { SiGithub, SiGooglechrome as SiChromewebstore } from 'react-icons/si';
import { FaLinkedin as SiLinkedin } from 'react-icons/fa6';
import projects from '../assets/mywork';
import services from '../assets/Services_Data';
import { profile, skillGroups, education } from '../data/profile';
import { submitContact } from '../data/contact';
import { SectionHead } from './Sections1';
import { Reveal, Tilt, Magnetic, SplitReveal, EASE } from './fx';
import { ProtectedImage } from './protection';
import { useMediaQuery, usePrefersReducedMotion, scrollToId } from './hooks';

/* ───────── Infinite skewed marquee ───────── */
export function Marquee() {
  const words = ['REACT', 'NODE.JS', 'SPRING BOOT', 'MQTT', 'WEBSOCKET', 'REDIS', 'POSTGRESQL', 'MONGODB', 'CHROME MV3', 'GEMINI', 'DOCKER', 'TYPESCRIPT'];
  const row = (rev) => (
    <div className={`marquee-row ${rev ? 'is-rev' : ''}`} aria-hidden="true">
      {[0, 1].map((k) => (
        <div className="marquee-track" key={k}>
          {words.map((w) => <span key={w + k}>{w}<i>✦</i></span>)}
        </div>
      ))}
    </div>
  );
  return <div className="marquee">{row(false)}{row(true)}</div>;
}

/* ───────── Projects: horizontal 3D gallery pinned while you scroll ───────── */
const GRADS = [
  ['#3cf0c5', '#1b6dff'], ['#8b6bff', '#ff5fd2'], ['#ffb547', '#ff5f6d'], ['#3cf0c5', '#8b6bff'],
  ['#5fd0ff', '#6c4cff'], ['#ff5fd2', '#ffb547'], ['#7cff8a', '#1bb0ff'],
];

function ProjectCard({ p, i }) {
  const [a, b] = GRADS[i % GRADS.length];
  return (
    <Tilt className="project" max={9} style={{ '--a': a, '--b': b }}>
      <div className="project-media">
        {p.w_img
          ? <ProtectedImage src={p.w_img} label={`${p.w_name} preview`} fit="contain" className="project-img" />
          : <div className="project-mono" aria-hidden="true">{p.w_name.split(' ')[0].slice(0, 2)}</div>}
        <span className="project-num">{String(p.w_no).padStart(2, '0')}</span>
        <span className={`pill ${p.w_status === 'live' ? 'pill-live' : 'pill-dev'}`}>
          {p.w_status === 'live' && <span className="live-dot" />}{p.w_status_label}
        </span>
      </div>
      <div className="project-body">
        <p className="project-cat">{p.w_category}</p>
        <h3>{p.w_name}</h3>
        <p className="project-tag">{p.w_tagline}</p>
        <p className="project-desc">{p.w_desc}</p>
        <div className="chips">{p.w_tech.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
        <div className="project-links">
          {p.w_link && <a className="btn btn-sm btn-primary" href={p.w_link} target="_blank" rel="noopener noreferrer">
            {p.w_link_label || 'Open'} <HiArrowUpRight aria-hidden="true" /></a>}
          {p.w_link2 && <a className="btn btn-sm btn-ghost" href={p.w_link2} target="_blank" rel="noopener noreferrer">
            <SiChromewebstore aria-hidden="true" /> {p.w_link2_label}</a>}
        </div>
      </div>
    </Tilt>
  );
}

export function Projects() {
  const wide = useMediaQuery('(min-width: 980px)');
  const reduced = usePrefersReducedMotion();
  const pinned = wide && !reduced;
  const outer = useRef(null);
  const track = useRef(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });
  const x = useTransform(smooth, (v) => -v * distance);
  const bar = useTransform(smooth, [0, 1], [0, 1]);

  useLayoutEffect(() => {
    if (!pinned) return undefined;
    const measure = () => setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth + 80));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [pinned]);

  const head = <SectionHead index="03" kicker="SELECTED WORK" title="Products I've built" accent="and shipped." />;

  if (!pinned) {
    return (
      <section id="projects" className="section container">
        {head}
        <div className="projects-grid">
          {projects.map((p, i) => <Reveal key={p.w_no} delay={(i % 2) * 0.08}><ProjectCard p={p} i={i} /></Reveal>)}
        </div>
      </section>
    );
  }
  return (
    <section id="projects" ref={outer} className="projects-pin" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="projects-sticky">
        <div className="container">{head}</div>
        <Motion.div className="projects-track" ref={track} style={{ x }}>
          {projects.map((p, i) => <ProjectCard p={p} i={i} key={p.w_no} />)}
          <div className="project project-end">
            <p>More on</p>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><SiGithub /> GitHub</a>
          </div>
        </Motion.div>
        <div className="container projects-progress"><Motion.span style={{ scaleX: bar }} /></div>
      </div>
    </section>
  );
}

/* ───────── Skills: 3D rotating tag sphere + bento groups ───────── */
function TagSphere({ tags }) {
  const box = useRef(null);
  const items = useRef([]);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    const n = tags.length;
    const pts = tags.map((_, i) => {             // Fibonacci sphere: evenly spread points
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = Math.PI * (3 - Math.sqrt(5)) * i;
      return [Math.cos(th) * r, y, Math.sin(th) * r];
    });
    let ax = 0.0025, ay = 0.004, tx = ax, ty = ay, raf = 0, visible = true;
    const R = () => (box.current ? box.current.clientWidth * 0.42 : 200);
    const render = () => {
      const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay), rad = R();
      pts.forEach((p, i) => {
        let [x, y, z] = p;
        let y1 = y * cx - z * sx; let z1 = y * sx + z * cx;   // rotate X
        let x2 = x * cy + z1 * sy; let z2 = -x * sy + z1 * cy; // rotate Y
        p[0] = x2; p[1] = y1; p[2] = z2;
        const s = (z2 + 2) / 3;
        const el = items.current[i];
        if (el) {
          el.style.transform = `translate3d(${x2 * rad}px, ${y1 * rad}px, 0) scale(${s})`;
          el.style.opacity = String(0.25 + 0.75 * ((z2 + 1) / 2));
          el.style.zIndex = String(Math.round(s * 100));
        }
      });
    };
    const loop = () => {
      ax += (tx - ax) * 0.05; ay += (ty - ay) * 0.05;
      if (visible) render();
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => {
      const r = box.current.getBoundingClientRect();
      ty = ((e.clientX - r.left) / r.width - 0.5) * 0.03;
      tx = -((e.clientY - r.top) / r.height - 0.5) * 0.03;
    };
    const onLeave = () => { tx = 0.0025; ty = 0.004; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(box.current);
    box.current.addEventListener('pointermove', onMove);
    box.current.addEventListener('pointerleave', onLeave);
    if (reduced) { ax = 0.4; ay = 0.6; render(); ax = ay = tx = ty = 0; render(); }
    else raf = requestAnimationFrame(loop);
    const el = box.current;
    return () => { cancelAnimationFrame(raf); io.disconnect(); el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', onLeave); };
  }, [tags, reduced]);
  return (
    <div className="sphere" ref={box} aria-hidden="true" data-cursor>
      <div className="sphere-glow" />
      {tags.map((t, i) => <span key={t} ref={(el) => { items.current[i] = el; }} className="sphere-tag">{t}</span>)}
    </div>
  );
}

export function Skills() {
  const tags = [...new Set(skillGroups.flatMap((g) => g.skills))].slice(0, 46);
  return (
    <section id="skills" className="section container">
      <SectionHead index="04" kicker="SKILLS" title="The stack" accent="I work in." />
      <div className="skills-layout">
        <Reveal className="sphere-wrap"><TagSphere tags={tags} /><p className="sphere-hint">Move your cursor over the sphere</p></Reveal>
        <div className="bento">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={(i % 2) * 0.08}>
              <Tilt className="card bento-card" max={6}>
                <h3><span className="bento-idx">{String(i + 1).padStart(2, '0')}</span>{g.title}</h3>
                <div className="chips">{g.skills.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Services: list rows with a hover spotlight ───────── */
export function Services() {
  return (
    <section id="services" className="section container">
      <SectionHead index="05" kicker="WHAT I DO" title="How I can help" accent="your team." />
      <ol className="services">
        {services.map((s, i) => (
          <Reveal as="li" key={s.s_no} delay={i * 0.04} className="service">
            <span className="service-no">{s.s_no}</span>
            <h3>{s.s_name}</h3>
            <p>{s.s_desc}</p>
            <HiArrowUpRight className="service-arrow" aria-hidden="true" />
          </Reveal>
        ))}
      </ol>
      <div className="edu">
        {education.map((e, i) => (
          <Reveal key={e.school} delay={i * 0.08}>
            <Tilt className="card edu-card" max={6}>
              <p className="kicker-sm">{e.degree}</p>
              <h3>{e.field}</h3>
              <p>{e.school}</p>
              <span className="pill">{e.status}</span>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────── Contact ───────── */
export function Contact() {
  const [state, setState] = useState('idle');   // idle | sending | sent | error
  const [copied, setCopied] = useState(false);
  const lastSent = useRef(0);
  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (Date.now() - lastSent.current < 30000) { setState('error'); return; }   // simple flood guard
    const data = new FormData(form);
    if (data.get('botcheck')) return;                                         // honeypot
    setState('sending');
    try {
      const { ok, data: res } = await submitContact(data);
      if (ok && res?.success) { setState('sent'); lastSent.current = Date.now(); form.reset(); }
      else setState('error');
    } catch { setState('error'); }
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* ignore */ }
  };
  return (
    <section id="contact" className="section container">
      <SectionHead index="06" kicker="CONTACT" title="Let's build something" accent="together." />
      <div className="contact-grid">
        <Reveal className="contact-info">
          <p className="contact-lead">Open to full-stack and software engineering roles. Have a role, a project or a question? My inbox is open.</p>
          <button type="button" className="email-big" onClick={copy} data-cursor>
            <span>{profile.email}</span>
            <AnimatePresence mode="wait" initial={false}>
              <Motion.span key={copied ? 'y' : 'n'} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}>
                {copied ? <HiCheck aria-label="Copied" /> : <HiClipboard aria-label="Copy email" />}
              </Motion.span>
            </AnimatePresence>
          </button>
          <a className="contact-line" href={profile.phoneHref}>{profile.phone}</a>
          <div className="contact-socials">
            <Magnetic><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><SiGithub /></a></Magnetic>
            <Magnetic><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><SiLinkedin /></a></Magnetic>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <form className="card contact-form" onSubmit={onSubmit}>
            <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <input type="hidden" name="subject" value="New message from portfolio" />
            <label><span>Name</span><input name="name" required maxLength={80} autoComplete="name" /></label>
            <label><span>Email</span><input name="email" type="email" required maxLength={120} autoComplete="email" /></label>
            <label><span>Message</span><textarea name="message" required rows={5} maxLength={2000} /></label>
            <button className="btn btn-primary" type="submit" disabled={state === 'sending'}>
              {state === 'sending' ? 'Sending…' : state === 'sent' ? 'Sent — thank you!' : <>Send message <HiPaperAirplane aria-hidden="true" /></>}
            </button>
            <p className="form-status" role="status">
              {state === 'error' && 'Could not send right now. Please email me directly.'}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── Footer with giant outlined name ───────── */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <SplitReveal text="ARUN BABU K S" as="p" className="footer-giant" stagger={0.08} />
        <div className="footer-row">
          <span>© {new Date().getFullYear()} {profile.name} · Built with React, Three.js & Framer Motion</span>
          <button type="button" className="to-top" onClick={() => scrollToId('home')} data-cursor>Back to top <HiArrowUp aria-hidden="true" /></button>
        </div>
      </div>
    </footer>
  );
}

export { EASE };
