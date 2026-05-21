"use client";

import { useEffect, useRef, useState } from 'react';
import Chatbot from './components/Chatbot';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const cursorRef = useRef(null);
  const canvasRef = useRef(null);
  const typedRef = useRef(null);

  useEffect(() => {
    // LOADER
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // CURSOR GLOW
    const handleMouseMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px';
        cursorRef.current.style.top = e.clientY + 'px';
      }
    };
    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    // PARTICLES
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];
    let animationId;

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.r = Math.random() * 1.5 + 0.3;
        this.alpha = Math.random() * 0.5 + 0.1;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.color = Math.random() > 0.5 ? '124,58,237' : '6,182,212';
      }
      update() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < 120; i++) particles.push(new Particle());

    function drawConnections() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(124,58,237,${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, W, H);
      drawConnections();
      particles.forEach(p => { p.update(); p.draw() });
      animationId = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  useEffect(() => {
    // TYPING
    const roles = ['Backend Developer', 'Python Developer', 'FastAPI Engineer', 'API Architect', 'MSc CS Student'];
    const el = typedRef.current;
    if (!el) return;

    let ri = 0, ci = 0, deleting = false;
    let typeTimeout;

    function type() {
      const word = roles[ri];
      if (!deleting) {
        el.textContent = word.slice(0, ci + 1);
        ci++;
        if (ci === word.length) {
          deleting = true;
          typeTimeout = setTimeout(type, 2000);
          return;
        }
      } else {
        el.textContent = word.slice(0, ci - 1);
        ci--;
        if (ci === 0) {
          deleting = false;
          ri = (ri + 1) % roles.length;
        }
      }
      typeTimeout = setTimeout(type, deleting ? 60 : 100);
    }
    typeTimeout = setTimeout(type, 1800);

    return () => clearTimeout(typeTimeout);
  }, []);

  useEffect(() => {
    // SCROLL REVEAL
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    }, { threshold: 0.12 });

    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [loading]);

  useEffect(() => {
    // ACTIVE NAV
    const handleScroll = () => {
      const nav = document.getElementById('navbar');
      if (nav) {
        nav.style.background = window.scrollY > 50 ? 'rgba(6,8,16,0.92)' : 'rgba(6,8,16,0.7)';
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobile = () => setMobileMenuOpen(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        alert('Message sent successfully!');
        e.target.reset();
      } else {
        alert('Failed to send message.');
      }
    } catch (err) {
      alert('An error occurred.');
    }
  };

  return (
    <>
      {/* LOADER */}
      <div id="loader" className={!loading ? 'hidden' : ''}>
        <div className="loader-name">Shraddha Ugale</div>
        <div className="loader-bar"><div className="loader-bar-fill"></div></div>
      </div>

      {/* CURSOR GLOW */}
      <div className="cursor-glow" id="cursorGlow" ref={cursorRef}></div>

      {/* NAVBAR */}
      <nav id="navbar">
        <a href="#hero" className="nav-logo">
          <span>Shraddha</span>
          <div className="nav-dot"></div>
        </a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#contact" className="nav-cta">Hire Me</a></li>
        </ul>
        <div className="hamburger" id="hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <span></span><span></span><span></span>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`} id="mobileMenu">
        <a href="#about" onClick={closeMobile}>About</a>
        <a href="#skills" onClick={closeMobile}>Skills</a>
        <a href="#experience" onClick={closeMobile}>Experience</a>
        <a href="#projects" onClick={closeMobile}>Projects</a>
        <a href="#education" onClick={closeMobile}>Education</a>
        <a href="#certifications" onClick={closeMobile}>Certifications</a>
        <a href="#contact" onClick={closeMobile}>Contact</a>
      </div>

      {/* HERO */}
      <section id="hero">
        <canvas id="particles" ref={canvasRef}></canvas>
        <div className={`hero-inner reveal ${!loading ? 'visible' : ''}`}>
          <div className="hero-badge">
            <div className="hero-badge-dot"></div>
            Available for opportunities
          </div>
          <h1 className="hero-name">Shraddha Ugale</h1>
          <div className="hero-role">
            <span id="typed-text" ref={typedRef}></span><span className="typed-cursor"></span>
          </div>
          <p className="hero-desc">Backend developer passionate about building scalable APIs and modern web applications using Python, FastAPI, and PostgreSQL. Turning complex backend logic into elegant, production-ready systems.</p>
          <div className="hero-btns">
            <a href="#projects" className="btn btn-primary">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
              View Projects
            </a>
            <a href="/api/resume" className="btn btn-outline" download="Shraddha_Ugale_Resume.pdf">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7,10 12,15 17,10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
              Resume
            </a>
            <a href="#contact" className="btn btn-cyan">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
              Contact
            </a>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="scroll-line"></div>
          <span>scroll</span>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="blob blob-purple" style={{ top: '-100px', right: '-200px' }}></div>
        <div className="reveal">
          <div className="section-label">01 — About</div>
          <h2 className="section-title">Who I <span className="grad">Am</span></h2>
        </div>
        <div className="about-grid">
          <div className="about-text reveal">
            <p>I'm <strong>Shraddha Ugale</strong>, an <strong>MSc Computer Science</strong> student and Backend Developer Intern at <strong>Application Square Infotech Pvt. Ltd., Nashik</strong>.</p>
            <p>My passion lies in <strong>API development and backend architecture</strong> — crafting systems that are clean, scalable, and built to last. I love the engineering challenge of making things work beautifully under the hood.</p>
            <p>I'm a constant learner — always exploring new technologies, frameworks, and patterns to level up my craft. Whether it's optimizing a database query or designing an elegant API contract, I bring care and precision to every line of code.</p>
          </div>
          <div className="about-stats reveal">
            <div className="stat-card"><div className="stat-num">3+</div><div className="stat-label">Internships Completed</div></div>
            <div className="stat-card"><div className="stat-num">8.61</div><div className="stat-label">BSc CGPA</div></div>
            <div className="stat-card"><div className="stat-num">2+</div><div className="stat-label">Projects Built</div></div>
            <div className="stat-card"><div className="stat-num">∞</div><div className="stat-label">Passion to Learn</div></div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="blob blob-cyan" style={{ bottom: '-80px', left: '-100px' }}></div>
        <div className="reveal" style={{ textAlign: 'center' }}>
          <div className="section-label">02 — Skills</div>
          <h2 className="section-title">Tech <span className="grad">Stack</span></h2>
          <p className="section-sub" style={{ margin: '0 auto 48px' }}>Technologies and tools I've been working with during my internships and personal projects.</p>
        </div>
        <div className="skills-grid reveal">
          <div className="skill-category">
            <div className="skill-icon">🐍</div>
            <div className="skill-cat-name">Languages</div>
            <div className="skill-tags">
              <span className="skill-tag">Python</span>
              <span className="skill-tag">Java</span>
              <span className="skill-tag">SQL</span>
            </div>
          </div>
          <div className="skill-category">
            <div className="skill-icon">⚡</div>
            <div className="skill-cat-name">Backend</div>
            <div className="skill-tags">
              <span className="skill-tag">FastAPI</span>
              <span className="skill-tag">REST APIs</span>
              <span className="skill-tag cyan">Swagger UI</span>
            </div>
          </div>
          <div className="skill-category">
            <div className="skill-icon">🗄️</div>
            <div className="skill-cat-name">Database</div>
            <div className="skill-tags">
              <span className="skill-tag cyan">PostgreSQL</span>
              <span className="skill-tag cyan">MySQL</span>
            </div>
          </div>
          <div className="skill-category">
            <div className="skill-icon">🎨</div>
            <div className="skill-cat-name">Frontend</div>
            <div className="skill-tags">
              <span className="skill-tag">HTML</span>
              <span className="skill-tag">CSS</span>
              <span className="skill-tag">Flutter</span>
            </div>
          </div>
          <div className="skill-category">
            <div className="skill-icon">🛠️</div>
            <div className="skill-cat-name">Tools</div>
            <div className="skill-tags">
              <span className="skill-tag cyan">Git</span>
              <span className="skill-tag cyan">GitHub</span>
              <span className="skill-tag">VS Code</span>
            </div>
          </div>
          <div className="skill-category">
            <div className="skill-icon">🧠</div>
            <div className="skill-cat-name">Concepts</div>
            <div className="skill-tags">
              <span className="skill-tag">OOPs</span>
              <span className="skill-tag">DBMS</span>
              <span className="skill-tag cyan">CRUD</span>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="reveal">
          <div className="section-label">03 — Experience</div>
          <h2 className="section-title">Work <span className="grad">Timeline</span></h2>
          <p className="section-sub">Internship experiences that shaped my backend development journey.</p>
        </div>
        <div className="timeline">
          <div className="timeline-item reveal">
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <div className="timeline-role">Backend Developer Intern</div>
              <div className="timeline-company">Application Square Infotech Pvt. Ltd., Nashik</div>
              <div className="timeline-period">2025 — Present</div>
              <ul className="timeline-list">
                <li>Developed RESTful APIs using Python and FastAPI for production-grade services</li>
                <li>Integrated PostgreSQL database with full schema design and query optimization</li>
                <li>Implemented CRUD operations with proper validation, error handling, and response models</li>
                <li>Tested and documented APIs using Swagger UI for seamless team collaboration</li>
              </ul>
            </div>
          </div>
          <div className="timeline-item reveal">
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <div className="timeline-role">Frontend Development Intern</div>
              <div className="timeline-company">Cognifyz Technologies Pvt. Ltd.</div>
              <div className="timeline-period">2023</div>
              <ul className="timeline-list">
                <li>Built responsive UI components using HTML, CSS, and JavaScript</li>
                <li>Gained hands-on experience with modern frontend development practices</li>
              </ul>
            </div>
          </div>
          <div className="timeline-item reveal">
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <div className="timeline-role">Web Development Intern</div>
              <div className="timeline-company">Nutshell InfoSoft Pvt. Ltd.</div>
              <div className="timeline-period">2023</div>
              <ul className="timeline-list">
                <li>Developed web solutions and worked on real-world client-facing projects</li>
                <li>Collaborated with a team to deliver features on schedule</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <div className="blob blob-purple" style={{ top: 0, left: '-150px' }}></div>
        <div className="reveal" style={{ textAlign: 'center' }}>
          <div className="section-label">04 — Projects</div>
          <h2 className="section-title">What I've <span className="grad">Built</span></h2>
          <p className="section-sub" style={{ margin: '0 auto 48px' }}>Projects that demonstrate my ability to design and build real-world applications.</p>
        </div>
        <div className="projects-grid reveal">
          <div className="project-card">
            <div className="project-num">PROJECT 01</div>
            <h3 className="project-title">E-Chatbot System</h3>
            <p className="project-desc">Automated chatbot system designed to provide efficient, real-time user interaction. Handles dynamic conversations, manages session state, and persists data to a relational database — all with a clean, responsive UI.</p>
            <div className="project-stack">
              <span className="stack-tag">HTML</span>
              <span className="stack-tag">CSS</span>
              <span className="stack-tag">PHP</span>
              <span className="stack-tag">MySQL</span>
            </div>
            <div className="project-links">
              <a href="#" className="project-btn gh">
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>
                GitHub
              </a>
              <a href="#" className="project-btn demo">
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" /><polyline points="15,3 21,3 21,9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                Live Demo
              </a>
            </div>
          </div>
          <div className="project-card">
            <div className="project-num">PROJECT 02</div>
            <h3 className="project-title">Fees Management System</h3>
            <p className="project-desc">Desktop application for managing complete student fee lifecycle — records, fee collection, due tracking, payment history, and receipt generation. Built with a clean Java Swing UI backed by a structured MySQL database.</p>
            <div className="project-stack">
              <span className="stack-tag">Java</span>
              <span className="stack-tag">Java Swing</span>
              <span className="stack-tag">MySQL</span>
            </div>
            <div className="project-links">
              <a href="#" className="project-btn gh">
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>
                GitHub
              </a>
              <a href="#" className="project-btn demo">
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" /><polyline points="15,3 21,3 21,9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                Live Demo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education">
        <div className="reveal">
          <div className="section-label">05 — Education</div>
          <h2 className="section-title">Academic <span className="grad">Background</span></h2>
          <p className="section-sub">My educational foundation that drives my technical knowledge and problem-solving mindset.</p>
        </div>
        <div className="edu-grid reveal">
          <div className="edu-card">
            <div className="edu-degree">MSc Computer Science</div>
            <div className="edu-school">Pursuing — Present</div>
            <div className="edu-score">Ongoing</div>
          </div>
          <div className="edu-card">
            <div className="edu-degree">BSc Computer Science</div>
            <div className="edu-school">Bachelor's Degree</div>
            <div className="edu-score">CGPA 8.61</div>
          </div>
          <div className="edu-card">
            <div className="edu-degree">HSC (12th Standard)</div>
            <div className="edu-school">Higher Secondary Certificate</div>
            <div className="edu-score">81%</div>
          </div>
          <div className="edu-card">
            <div className="edu-degree">SSC (10th Standard)</div>
            <div className="edu-school">Secondary School Certificate</div>
            <div className="edu-score">82%</div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications">
        <div className="blob blob-cyan" style={{ top: 0, right: '-100px' }}></div>
        <div className="reveal">
          <div className="section-label">06 — Certifications</div>
          <h2 className="section-title">Credentials & <span className="grad">Recognition</span></h2>
          <p className="section-sub">Professional certifications and programs that validate my skills.</p>
        </div>
        <div className="cert-grid reveal">
          <div className="cert-card">
            <div className="cert-icon">🏆</div>
            <div>
              <div className="cert-name">GTT Foundation LifeSkill Program</div>
              <div className="cert-issuer">GTT Foundation Pune</div>
            </div>
          </div>
          <div className="cert-card">
            <div className="cert-icon">🎨</div>
            <div>
              <div className="cert-name">Frontend Development Internship</div>
              <div className="cert-issuer">Cognifyz Technologies Pvt. Ltd.</div>
            </div>
          </div>
          <div className="cert-card">
            <div className="cert-icon">🌐</div>
            <div>
              <div className="cert-name">Web Development Internship</div>
              <div className="cert-issuer">Nutshell InfoSoft Pvt. Ltd.</div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="reveal" style={{ textAlign: 'center' }}>
          <div className="section-label">07 — Contact</div>
          <h2 className="section-title">Let's <span className="grad">Connect</span></h2>
          <p className="section-sub" style={{ margin: '0 auto 56px' }}>Have an opportunity or just want to say hello? I'm always open to interesting conversations.</p>
        </div>
        <div className="contact-wrapper">
          <div className="contact-info reveal">
            <a href="mailto:ugaleshraddha9@gmail.com" className="contact-link-item">
              <div className="contact-link-icon email">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
              </div>
              <div>
                <div className="contact-link-text">Email</div>
                <div className="contact-link-val">ugaleshraddha9@gmail.com</div>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/shraddha-ugale-a51122315" target="_blank" className="contact-link-item">
              <div className="contact-link-icon linkedin">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
              </div>
              <div>
                <div className="contact-link-text">LinkedIn</div>
                <div className="contact-link-val">linkedin.com/in/shraddha-ugale-a51122315</div>
              </div>
            </a>
            <a href="https://github.com/shraddha1114" target="_blank" className="contact-link-item">
              <div className="contact-link-icon github">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>
              </div>
              <div>
                <div className="contact-link-text">GitHub</div>
                <div className="contact-link-val">github.com/shraddha1114</div>
              </div>
            </a>
          </div>
          <div className="contact-form reveal">
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-row">
                <div className="form-group">
                  <label>Name</label>
                  <input type="text" name="name" placeholder="Your name" required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" placeholder="your@email.com" required />
                </div>
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input type="text" name="subject" placeholder="What's this about?" required />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea name="message" placeholder="Tell me about the opportunity or project..." required></textarea>
              </div>
              <button type="submit" className="submit-btn">Send Message →</button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-left">Designed &amp; Developed with ♥ by <span>Shraddha Ugale</span> · 2026</div>
        <div className="footer-right">
          <a href="mailto:ugaleshraddha9@gmail.com" className="footer-social" title="Email">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
          </a>
          <a href="https://www.linkedin.com/in/shraddha-ugale-a51122315" target="_blank" className="footer-social" title="LinkedIn">
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
          </a>
          <a href="https://github.com/shraddha1114" target="_blank" className="footer-social" title="GitHub">
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>
          </a>
        </div>
      </footer>
      <Chatbot />
    </>
  );
}
