import { useEffect, useRef, useState } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { HiArrowTopRightOnSquare, HiCodeBracket, HiCloud, HiCircleStack, HiCpuChip, HiServerStack, HiWrenchScrewdriver } from 'react-icons/hi2';
import { SiCss3, SiDocker, SiGit, SiGithub, SiJavascript, SiMongodb, SiNodedotjs, SiOpenai, SiPostgresql, SiReact, SiRedis, SiSpringboot, SiTailwindcss, SiTypescript } from 'react-icons/si';
import portrait from '../assets/profile.png';
import aboutPortrait from '../assets/AboutImg.png';
import resume from '../assets/resume.pdf';
import projects from '../assets/mywork';
import services from '../assets/Services_Data';
import { profile, biography, experience, experienceEntries, education, skillGroups } from '../data/profile';
import { submitContact } from '../data/contact';
import ProtectedPortrait from '../components/ProtectedPortrait';
import './modern.css';

const sections = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
];

const headlines = ['REST APIs.', 'React applications.', 'real-time IoT systems.', 'Chrome extensions.'];
const projectNotes = experienceEntries.slice(experience.length);
const skillIcons = {
  'Frontend engineering': HiCodeBracket,
  'Backend & APIs': HiServerStack,
  'Databases & real-time systems': HiCircleStack,
  'Cloud & delivery': HiCloud,
  'AI & product integrations': HiCpuChip,
  'Engineering practices': HiWrenchScrewdriver,
};
const technologyIcons = {
  React: SiReact, JavaScript: SiJavascript, TypeScript: SiTypescript, 'Node.js': SiNodedotjs,
  'Spring Boot': SiSpringboot, PostgreSQL: SiPostgresql, MongoDB: SiMongodb, Redis: SiRedis,
  Docker: SiDocker, Git: SiGit, GitHub: SiGithub, 'Tailwind CSS': SiTailwindcss,
  'OpenAI API': SiOpenai, CSS: SiCss3,
};

function TechnologyChip({ technology, animated = false, index = 0 }) {
  const Icon = technologyIcons[technology];
  const chip = <><span className="modern-chip-icon">{Icon ? <Icon aria-hidden="true" /> : '•'}</span>{technology}</>;
  if (!animated) return <span className="modern-tech-chip">{chip}</span>;
  return <Motion.li whileHover={{ scale: 1.08, rotate: index % 2 ? 1.5 : -1.5, y: -2 }}
    transition={{ type: 'spring', stiffness: 420, damping: 16 }}>{chip}</Motion.li>;
}

function Typewriter() {
  const reducedMotion = useReducedMotion();
  const [{ phrase, length, deleting }, setTyping] = useState({ phrase: 0, length: 0, deleting: false });
  const text = headlines[phrase];

  useEffect(() => {
    if (reducedMotion) return;
    const complete = length === text.length;
    const empty = length === 0;
    const timer = window.setTimeout(() => {
      if (deleting && empty) {
        setTyping({ phrase: (phrase + 1) % headlines.length, length: 0, deleting: false });
      } else if (!deleting && complete) {
        setTyping({ phrase, length, deleting: true });
      } else {
        setTyping({ phrase, length: length + (deleting ? -1 : 1), deleting });
      }
    }, deleting ? (empty ? 230 : 32) : (complete ? 1750 : 61));
    return () => window.clearTimeout(timer);
  }, [deleting, length, phrase, reducedMotion, text]);

  return (
    <>
      <span className="visually-hidden">I build REST APIs, React applications, real-time IoT systems, and Chrome extensions.</span>
      <span className="modern-type-line" aria-hidden="true">
        I build <span className="modern-typed">{reducedMotion ? headlines[0] : text.slice(0, length)}</span>
        {!reducedMotion && <span className="modern-caret" />}
      </span>
    </>
  );
}

function TechnologyRail() {
  const technologies = skillGroups.flatMap(({ skills }) => skills);
  const items = [...technologies, ...technologies];
  return (
    <div className="modern-tech-rail" aria-label="Technologies">
      <div className="modern-tech-track">
        {items.map((technology, index) => <TechnologyChip technology={technology} key={technology + '-' + index} />)}
      </div>
    </div>
  );
}

function ContactForm() {
  const [status, setStatus] = useState('');
  const pending = useRef(false);

  async function send(event) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    pending.current = true;
    setStatus('sending');
    try {
      const { ok, data } = await submitContact(new FormData(form));
      if (!ok || !data.success) {
        setStatus('error');
        return;
      }
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      pending.current = false;
    }
  }

  return (
    <form className="modern-form" onSubmit={send}>
      <label>Name<input name="name" autoComplete="name" required /></label>
      <label>Email<input type="email" name="email" autoComplete="email" required /></label>
      <label>Message<textarea name="message" rows={5} required /></label>
      <button className="modern-button modern-primary" disabled={status === 'sending'}>Send Message</button>
      <div role="status" aria-live="polite">
        {{ sending: 'Sending your message…', success: 'Message sent. Thanks for reaching out!', error: 'Your message couldn’t be sent. Please try again.' }[status]}
      </div>
    </form>
  );
}

function Projects() {
  return (
    <div className="modern-projects">
      {projects.map((project) => (
        <Motion.article className="modern-project modern-panel" key={project.w_no}
          initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }} transition={{ duration: .45, delay: (project.w_no - 1) * .04 }}
          whileHover={{ y: -8, rotateX: 2, rotateY: project.w_no % 2 ? -2 : 2, scale: 1.012 }}
          whileTap={{ scale: .99 }}>
          <div className="modern-project-art" data-project={project.w_no}>
            {project.w_img
              ? <img src={project.w_img} alt="" loading="lazy" />
              : <span aria-hidden="true">{project.w_name.split(' ')[0]}</span>}
          </div>
          <div className="modern-project-body">
            <p className="modern-label">{project.w_status_label}</p>
            <h3>{project.w_name}</h3>
            <p className="modern-emphasis">{project.w_tagline}</p>
            <p>{project.w_desc}</p>
            <ul className="modern-tags">{project.w_tech.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className="modern-links">
              {project.w_link && <a href={project.w_link} target="_blank" rel="noopener noreferrer"><HiArrowTopRightOnSquare aria-hidden="true" />{project.w_link_label}</a>}
              {project.w_link2 && <a href={project.w_link2} target="_blank" rel="noopener noreferrer"><HiArrowTopRightOnSquare aria-hidden="true" />{project.w_link2_label}</a>}
            </div>
          </div>
        </Motion.article>
      ))}
    </div>
  );
}

export default function ModernPortfolio({ onReturn }) {
  const heading = useRef(null);
  const page = useRef(null);
  const reducedMotion = useReducedMotion();
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-modern-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('portfolio-modern-theme', theme);
    } catch {
      // Theme preference remains available for the current session.
    }
  }, [theme]);

  useEffect(() => {
    heading.current.focus({ preventScroll: true });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('modern-arrived');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    page.current.querySelectorAll('.modern-section').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={'modern theme-' + theme} ref={page}>
      <div className="modern-sweep" aria-hidden="true" />
      <header className="modern-header">
        <div className="modern-shell modern-header-inner">
          <a className="modern-brand" href="#modern-home"><span aria-hidden="true">AB</span> Arun Babu K S</a>
          <nav aria-label="Modern portfolio">
            {sections.map(([id, name]) => <a key={id} href={'#modern-' + id}>{name}</a>)}
          </nav>
          <div className="modern-header-actions">
            <a className="modern-button modern-primary" href={resume} download>Résumé</a>
            <button className="modern-button modern-theme-toggle" type="button"
              onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
              aria-label={'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode'}>
              <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
            <button className="modern-button" type="button" onClick={onReturn}>Back to Original</button>
          </div>
        </div>
      </header>
      <main id="modern-home" className="modern-shell">
        <section className="modern-hero" aria-labelledby="modern-title">
          <div className="modern-hero-copy">
            <p className="modern-role">Software Engineer</p>
            <h1 id="modern-title" ref={heading} tabIndex={-1}>Hi, I’m Arun Babu K S.<br /><Typewriter /></h1>
            <p>Software Engineer at Daacoworks Technologies in Madurai, India. I build enterprise IoT and SCADA applications alongside AI products and browser extensions.</p>
            <div className="modern-links">
              <a className="modern-button modern-primary" href="#modern-contact">Let’s Connect</a>
              <a className="modern-button" href="#modern-projects">View My Work</a>
              <a className="modern-button" href={resume} download>My Resume</a>
            </div>
            <div className="modern-hero-meta">
              <span>{profile.location}</span>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={'mailto:' + profile.email}>Email</a>
            </div>
          </div>
          <div className="modern-stage">
            <div className="modern-frame">
              <ProtectedPortrait src={portrait} label="Portrait of Arun Babu K S" />
              <div className="modern-frame-caption"><strong>{profile.name}</strong><span>{profile.role}</span></div>
            </div>
            {['React', 'Node.js', 'Spring Boot'].map((item, index) => (
              <Motion.span className="modern-tech-float" key={item} aria-hidden="true"
                animate={reducedMotion ? { y: 0 } : { y: [0, -7, 0] }}
                transition={reducedMotion ? { duration: 0 } : { duration: 3.6 + index * .35, repeat: Infinity, delay: index * .37, ease: 'easeInOut' }}>
                {item}
              </Motion.span>
            ))}
          </div>
        </section>

       <dl className="modern-metrics">
          <div><dt>Years of experience</dt><dd>1+</dd></div>
          <div><dt>Real-world projects</dt><dd>6+</dd></div>
          <div><dt>Production deployments</dt><dd>6+</dd></div>
        </dl>

        <section className="modern-section" id="modern-about" aria-labelledby="modern-about-title">
          <p className="modern-label">About</p>
          <h2 id="modern-about-title">Full-stack engineering for <em>real-time systems.</em></h2>
          <div className="modern-about">
            <div className="modern-about-portrait modern-panel">
              <ProtectedPortrait src={aboutPortrait} label="Second portrait of Arun Babu K S" />
            </div>
            <div className="modern-bio">
              {biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
         </section>

        <section className="modern-section" id="modern-experience" aria-labelledby="modern-experience-title">
          <p className="modern-label">Experience</p>
          <h2 id="modern-experience-title">Where I’ve <em>worked.</em></h2>
          <ol className="modern-timeline">
            {experience.map(({ company, role, period, summary, contributions, technologies }) => (
              <Motion.li key={company} className="modern-panel"
                initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }} transition={{ duration: .45 }}>
                <h3>{role} at {company}</h3>
                <p className="modern-label">{period}</p>
                <p>{summary}</p>
                <ul>{contributions.map((point) => <li key={point}>{point}</li>)}</ul>
                <ul className="modern-tags">{technologies.map((item) => <li key={item}>{item}</li>)}</ul>
              </Motion.li>
            ))}
          </ol>
        </section>

        <section className="modern-section" id="modern-services" aria-labelledby="modern-services-title">
          <p className="modern-label">Services</p>
          <h2 id="modern-services-title">What I <em>do.</em></h2>
          <div className="modern-service-grid">
            {services.map(({ s_no, s_name, s_desc }, index) => (
              <Motion.article className="modern-panel" key={s_no}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }} transition={{ duration: .4, delay: index * .045 }}>
                <h3>{s_name}</h3><p>{s_desc}</p>
              </Motion.article>
            ))}
          </div>
        </section>

        <section className="modern-section" id="modern-projects" aria-labelledby="modern-projects-title">
          <p className="modern-label">Featured projects</p>
          <h2 id="modern-projects-title">Apps, extensions &amp; <em>tools.</em></h2>
          <Projects />
          <TechnologyRail />
          <details className="modern-panel modern-project-notes">
            <summary>More about how I built these projects</summary>
            {projectNotes.map(({ title, technologies, description: [summary, ...points] }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{summary}</p>
                <ul>{points.map((point) => <li key={point}>{point.replace(/^• /, '')}</li>)}</ul>
                <p className="modern-label">{technologies}</p>
              </div>
            ))}
          </details>
        </section>

        <section className="modern-section" id="modern-skills" aria-labelledby="modern-skills-title">
          <p className="modern-label">Skills</p>
          <h2 id="modern-skills-title">Technologies I <em>work with.</em></h2>
          <div className="modern-skill-grid">
            {skillGroups.map(({ title, skills }) => {
              const Icon = skillIcons[title] || HiCodeBracket;
              return (
                <Motion.article className="modern-panel" key={title}
                  initial={{ opacity: 0, scale: .97 }} whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.18 }} transition={{ duration: .42 }}>
                  <h3><span className="modern-skill-icon"><Icon aria-hidden="true" /></span>{title}</h3>
                  <ul className="modern-tags">{skills.map((skill, index) => <TechnologyChip technology={skill} animated index={index} key={skill} />)}</ul>
                </Motion.article>
              );
            })}
          </div>
        </section>

        <section className="modern-section" id="modern-education" aria-labelledby="modern-education-title">
          <p className="modern-label">Education</p>
          <h2 id="modern-education-title">Academic <em>foundation.</em></h2>
          <ul className="modern-education">
            {education.map(({ school, degree, field, status }) => (
              <Motion.li className="modern-panel" key={school}
                initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }} transition={{ duration: .45 }}>
                <div><h3>{degree} in {field}</h3><p>{school}</p></div>
                <span className="modern-label">{status}</span>
              </Motion.li>
            ))}
          </ul>
        </section>

        <section className="modern-section modern-contact" id="modern-contact" aria-labelledby="modern-contact-title">
          <div>
            <h2 id="modern-contact-title">Let’s Connect</h2>
            <p>Reach out to discuss a project, collaboration, or opportunity.</p>
            <div className="modern-contact-links">
              <a href={'mailto:' + profile.email}>{profile.email}</a>
              <a href={profile.phoneHref}>{profile.phone}</a>
            </div>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer className="modern-shell modern-footer">
        <p>© 2026 Arun Babu K S. All rights reserved.</p>
        <div className="modern-links">
          <a href={'mailto:' + profile.email}>Email</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}
