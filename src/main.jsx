
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Award, BriefcaseBusiness, Code2, Download, ExternalLink, Github, GraduationCap, Linkedin, Mail, MapPin, Menu, Moon, Phone, Send, ShieldCheck, Sun, Terminal, X } from 'lucide-react';
import { profile, projects, skillGroups } from './profile.js';
import './styles.css';

const navigation = [['Home', '#home'], ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Experience', '#experience'], ['Resume', '#resume'], ['Contact', '#contact']];

function SectionHeading({ number, label, children, note }) {
  return <div className="section-heading reveal"><span className="section-index">{number} / {label}</span><h2>{children}</h2>{note && <p className="heading-note">{note}</p>}</div>;
}

function TagList({ items }) {
  return <div className="tag-row">{items.map(item => <span key={item}>{item}</span>)}</div>;
}

function AccentWord({ text }) {
  const splitAt = text.indexOf(' ');
  return splitAt < 0
    ? <span className="word-accent">{text}</span>
    : <><span className="word-accent">{text.slice(0, splitAt)}</span>{text.slice(splitAt)}</>;
}

function Header({ dark, setDark }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <header className="header">
    <a className="brand" href="#home" onClick={closeMenu} aria-label="Kistagiri Rajkumar, home"><span className="brand-mark">KR<span>.</span></span><span className="brand-label">PORTFOLIO<span>JAVA FULL STACK DEVELOPER</span></span></a>
    <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">{navigation.map(([label, link]) => <a key={label} href={link} onClick={closeMenu}>{label}</a>)}</nav>
    <div className="header-actions"><button className="theme-toggle" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}>{dark ? <Sun size={17}/> : <Moon size={17}/>}</button><a className="header-contact" href="#contact">Let’s talk <ArrowUpRight size={15}/></a><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen ? <X/> : <Menu/>}</button></div>
  </header>;
}

function PortraitArt() {
  return <div className="hero-art" aria-label="Portrait of Kistagiri Rajkumar">
    <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="portrait-card">
      <div className="portrait-top"><span>DEVELOPER / 2025</span><span className="portrait-index">01 — 04</span></div>
      <div className="portrait-visual"><img className="portrait-photo" src={`${import.meta.env.BASE_URL}images/rajkumar.jpg`} alt="Kistagiri Rajkumar"/><div className="portrait-caption"><span>FIG. 01</span><span>THE BUILDER</span></div></div>
      <div className="portrait-bottom"><span>CURIOUS BY NATURE</span><Code2 size={16}/></div>
    </div><div className="floating-chip chip-java"><span className="chip-icon">☕</span><span>JAVA<span>BACKEND</span></span></div><div className="floating-chip chip-react"><span className="react-symbol">✳</span><span>REACT<span>FRONTEND</span></span></div><div className="art-coordinate">14° 40′ N<br/>77° 36′ E</div><div className="art-cross">+</div>
  </div>;
}

function Hero() {
  return <><section id="home" className="hero section-wrap"><div className="hero-copy"><div className="eyebrow"><span className="status-dot"/> JAVA FULL STACK DEVELOPER</div><p className="hero-greeting">Hello, I’m</p><h1>{profile.name.split(' ').at(-1).toUpperCase()}</h1><p className="hero-fullname">{profile.name}</p><p className="hero-role">{profile.role}</p><p className="hero-intro">I build secure, responsive web applications using Java, Spring Boot, MySQL and modern frontend technologies.</p><div className="hero-actions"><a className="button button-primary" href="#projects">View projects <ArrowRight size={16}/></a><a className="button button-quiet" href={profile.resume} download="Kistagiri-Rajkumar-Resume.pdf">Download resume <Download size={15}/></a></div><div className="hero-socials"><span>CONNECT WITH ME</span><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17}/></a></div><div className="hero-meta"><span><MapPin size={14}/> {profile.location.toUpperCase()}</span></div></div><PortraitArt/><a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/></a></section><Stats/></>;
}

function Stats() {
  return <div className="stats-band section-wrap reveal"><div><strong>6<span> mo</span></strong><small>PROFESSIONAL EXPERIENCE</small></div><div><strong>4</strong><small>SKILL AREAS</small></div><div><strong>3</strong><small>FEATURED PROJECTS</small></div><div><strong>80<span>%</span></strong><small>B.TECH RESULT</small></div></div>;
}

function Fact({ label, title, detail }) {
  return <div className="fact"><span className="fact-label">{label}</span><strong>{title}</strong><span>{detail}</span></div>;
}

function About() {
  return <section id="about" className="section section-wrap about-section"><SectionHeading number="01" label="ABOUT ME">Building useful<br/><span>web experiences.</span></SectionHeading><div className="about-content reveal"><div className="about-main"><p className="lead">{profile.summary}</p><p>I enjoy solving real-world problems, learning new tools, and building software that is secure, clear, and dependable from database to browser.</p><a className="text-link" href="#contact">Let’s connect <ArrowRight size={16}/></a></div><div className="about-facts"><Fact label="NAME" title="Kistagiri Rajkumar" detail="Java Full Stack Developer"/><Fact label="LOCATION" title="Anantapur" detail="Andhra Pradesh, India"/><Fact label="EDUCATION" title="B.Tech, CSE" detail="ALITS · 2025 · 80%"/></div><div className="about-cards"><article><GraduationCap/><span>EDUCATION</span><strong>B.Tech in Computer Science</strong><small>ALITS, Anantapur · 2021–2025</small></article><article><BriefcaseBusiness/><span>EXPERIENCE</span><strong>Trainee Software Engineer</strong><small>Spirit Data Solution · May–Oct 2026</small></article><article><ShieldCheck/><span>RECOGNITION</span><strong>Best Final Year Project</strong><small>GCB-WMP · ALITS · 2025</small></article></div></div></section>;
}

function Skills() {
  return <section id="skills" className="section section-wrap skills-section"><SectionHeading number="02" label="TECHNICAL SKILLS" note="A practical toolkit for building full stack applications.">Tools I use<br/><span>to build.</span></SectionHeading><div className="skill-groups">{skillGroups.map((group, i) => <article className="skill-group reveal" key={group.name}><div className="skill-group-heading"><div className="skill-icon">{i === 0 ? <Terminal size={18}/> : i === 1 ? <Code2 size={18}/> : i === 2 ? <ArrowUpRight size={18}/> : <BriefcaseBusiness size={18}/>}</div><h3><AccentWord text={group.name}/></h3></div><div className="skill-pills">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>)}</div></section>;
}

function ExperienceItem({ icon: Icon, duration, type, title, company, description, tags }) {
  return <article className="timeline-item reveal"><div className="timeline-marker"><Icon size={17}/></div><div className="timeline-date">{duration}<span>{type}</span></div><div className="timeline-body"><div className="timeline-title"><div><h3><AccentWord text={title}/></h3><span className="company">{company}</span></div><ArrowUpRight size={18}/></div><p>{description}</p><TagList items={tags}/></div></article>;
}

function Experience() {
  return <section id="experience" className="section section-wrap experience-section"><SectionHeading number="04" label="EXPERIENCE" note="Hands-on experience building backend features and web applications.">Where I’ve<br/><span>worked.</span></SectionHeading><div className="timeline"><ExperienceItem icon={BriefcaseBusiness} duration="MAY 5 – OCT 20, 2026" type="TRAINEE SOFTWARE ENGINEER" title="Trainee Software Engineer" company="Spirit Data Solution" description="Built persistence and CRUD features with Hibernate, Spring Data JPA, and MySQL. Implemented input validation and centralized exception handling, developed JWT-based authentication and role-based authorization with Spring Security, and tested REST APIs with Postman." tags={['Java', 'Spring Boot', 'Hibernate', 'JPA', 'MySQL', 'JWT', 'Postman']}/><ExperienceItem icon={Code2} duration="3 MONTHS" type="INTERNSHIP" title="Full Stack Web Developer Intern" company="Full Stack Web Development" description="Completed a three-month internship focused on full stack web development, building practical experience across frontend interfaces and application workflows." tags={['HTML5', 'CSS3', 'JavaScript', 'React.js']}/></div></section>;
}

function ProjectVisual({ type }) {
  return <div className={`project-visual ${type}`} aria-hidden="true"><div className="visual-toolbar"><i/><i/><i/><span>{type === 'banking' ? 'CORE BANKING' : type === 'security' ? 'THREAT ANALYSIS' : 'RAJKUMAR.DEV'}</span></div><div className="visual-content"><div className="visual-sidebar"><b/><b/><b/><b/></div><div className="visual-dashboard"><div className="visual-heading"/><div className="visual-metrics"><i/><i/><i/></div><div className="visual-chart"><b/><b/><b/><b/><b/><b/><b/><b/><b/></div><div className="visual-row"/><div className="visual-row short"/></div></div></div>;
}

function ProjectCard({ project, index }) {
  return <article className="project-card reveal"><ProjectVisual type={project.visual}/><div className="project-card-body"><span className="project-type">0{index + 1} · {project.type}</span><h3><AccentWord text={project.name}/></h3><p>{project.description}</p><TagList items={project.stack}/><div className="project-actions">{project.link && <a className="button button-primary" href={project.link} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={14}/></a>}{project.github && <a className="button button-quiet" href={project.github} target="_blank" rel="noreferrer"><Github size={14}/> GitHub</a>}</div></div></article>;
}

function Projects() {
  return <section id="projects" className="section section-wrap projects-section"><div className="projects-head reveal"><SectionHeading number="03" label="SELECTED PROJECTS">Ideas turned<br/><span>into software.</span></SectionHeading><span className="project-count">PROJECTS BUILT WITH PURPOSE <ArrowDownRight size={15}/></span></div><div className="project-grid">{projects.map((project, i) => <ProjectCard key={project.name} project={project} index={i}/>)}</div></section>;
}

function Education() {
  return <section className="section section-wrap education-section"><SectionHeading number="05" label="EDUCATION & RECOGNITION">A foundation<br/><span>for what’s next.</span></SectionHeading><div className="education-grid"><article className="education-card reveal"><div className="education-icon"><GraduationCap size={22}/></div><div className="education-details"><span className="fact-label">BACHELOR OF TECHNOLOGY · 2021 — 2025</span><h3>Computer Science & Engineering</h3><p>Anantha Lakshmi Institute of Technology & Sciences, Anantapur</p></div><div className="education-score"><strong>80<span>%</span></strong><span>FINAL SCORE</span></div></article><div className="education-secondary"><article className="education-card reveal"><div className="education-icon"><GraduationCap size={20}/></div><div className="education-details"><span className="fact-label">INTERMEDIATE · 2021</span><h3>MPC</h3><p>Sri Satya Sai Junior College, Ananthapur</p></div><strong className="education-percent">85.7%</strong></article><article className="education-card reveal"><div className="education-icon"><GraduationCap size={20}/></div><div className="education-details"><span className="fact-label">SSC · 2019</span><h3>ZPHS (Central)</h3><p>Pendekal R.S.</p></div><strong className="education-percent">85%</strong></article></div></div><div className="award-line reveal"><Award size={19}/><span><strong>Best Final Year Project — 2025</strong> · ALITS College · GCB-WMP</span></div></section>;
}

function Contact() {
  const [status, setStatus] = useState('');
  function submit(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`);
    const body = encodeURIComponent(`${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('Your email app should open with the message ready to send.');
  }
  return <section id="contact" className="section section-wrap contact-section"><div className="contact-copy reveal"><span className="section-index">06 / CONTACT</span><h2>Let’s build<br/><span>something useful.</span></h2><p>I’m open to opportunities and conversations about Java, backend engineering, and full stack development.</p><a className="contact-email" href={`mailto:${profile.email}`}><Mail size={16}/>{profile.email} <ArrowUpRight size={17}/></a><a className="contact-email" href={`tel:${profile.phone}`}><Phone size={16}/>{profile.phone} <ArrowUpRight size={17}/></a><div className="socials"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ExternalLink size={13}/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ExternalLink size={13}/></a></div></div><form className="contact-form reveal" onSubmit={submit}>
    <div className="form-top"><span>01 — SAY HELLO</span><Mail size={17}/></div><label>Your name<input required minLength="2" maxLength="80" name="name" autoComplete="name" placeholder="How should I call you?"/></label><label>Email address<input required type="email" maxLength="254" name="email" autoComplete="email" placeholder="you@company.com"/></label><label>Your message<textarea required minLength="10" maxLength="5000" name="message" rows="3" placeholder="Tell me a little about it..."/></label><button className="button button-primary form-submit" type="submit">Prepare email <Send size={15}/></button><p className="form-note" aria-live="polite">{status || 'Your email app will open with the message ready to send.'}</p>
  </form></section>;
}

function App() {
  const [dark, setDark] = useState(() => { try { return localStorage.getItem('portfolio-theme-v2') === 'dark'; } catch { return false; } });
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; try { localStorage.setItem('portfolio-theme-v2', dark ? 'dark' : 'light'); } catch { /* Storage may be disabled. */ } }, [dark]);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible')); return undefined; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return <div className="site-shell"><Header dark={dark} setDark={setDark}/><main><Hero/><About/><Skills/><Projects/><Experience/><Education/>
    <section id="resume" className="resume-band"><div className="resume-inner section-wrap reveal"><div><span className="section-index">RESUME</span><h2>Ready to take a closer look?</h2><p>Download my resume for the full experience and education details.</p></div><a className="button button-light" href={profile.resume} download="Kistagiri-Rajkumar-Resume.pdf"><Download size={16}/> Download resume <ArrowUpRight size={15}/></a></div></section>
    <Contact/></main><footer className="footer section-wrap"><a className="footer-brand" href="#home">KR<span>.</span></a><span>DESIGNED & BUILT WITH CARE · © {new Date().getFullYear()} KISTAGIRI RAJKUMAR</span><a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={14}/></a></footer></div>;
}

createRoot(document.getElementById('root')).render(<App/>);
