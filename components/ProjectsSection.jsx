'use client';
import { useRef, useCallback } from 'react';
import '../styles/projects.css';

const projects = [
  {
    number: '01',
    title: 'Strzykawa',
    subtitle: 'Palarnia kawy, Częstochowa',
    description: 'Sklep internetowy dla lokalnej palarni kawy. Szybki, widoczny w Google, sprzedaje bez prowizji od marketplace.',
    reveal: 'Frontend odpięty od Shopify, dane przez Storefront API. Feed produktowy do Merchant Center, dane strukturalne JSON-LD, własny tracker widoczności w odpowiedziach AI.',
    role: 'Frontend + SEO',
    stack: 'Headless Shopify · React · Next.js',
    href: 'https://strzykawa.com',
    logo: '/strzykawa-logo.png',
  },
  {
    number: '02',
    title: 'WHEN',
    subtitle: 'Autorski system rezerwacji',
    description: 'System rezerwacji dla małych firm. Klient klika, rezerwuje — ty masz to w panelu. Bez Booksy, bez prowizji.',
    reveal: 'Jedna instancja obsługuje wielu klientów, dane rozdzielone przez Row Level Security. Widget do osadzenia na cudzej stronie, panel admina z harmonogramem i powiadomieniami.',
    role: 'Fullstack',
    stack: 'Next.js · Supabase · TypeScript',
    href: 'https://whenbooking.pl',
    logo: '/when-logo.svg',
  },
];

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const timerRef = useRef(null);

  const onEnter = useCallback(() => {
    clearTimeout(timerRef.current);
    const el = cardRef.current;
    if (!el) return;
    el.classList.remove('is-leaving');
    // Restart scan animation
    const scan = el.querySelector('.project-reveal-scan');
    if (scan) {
      scan.style.animation = 'none';
      void scan.offsetWidth;
      scan.style.animation = '';
    }
    el.classList.add('is-hovered');
  }, []);

  const onLeave = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    el.classList.remove('is-hovered');
    el.classList.add('is-leaving');
    timerRef.current = setTimeout(() => el.classList.remove('is-leaving'), 400);
  }, []);

  const urlLabel = project.href.replace('https://', '');

  return (
    <a
      ref={cardRef}
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="project-card card-in"
      style={{ '--i': index }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {/* Kadr wizualny */}
      <div className="project-card-visual">

        {/* Poświata teal */}
        <div className="project-card-glow" aria-hidden="true" />
        {/* Scanlines */}
        <div className="project-card-scanlines" aria-hidden="true" />

        {/* Logo klienta — wycentrowane */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.logo}
          alt={project.title}
          className="project-card-logo"
          aria-hidden="true"
        />

        {/* Hover reveal */}
        <div className="project-reveal" aria-hidden="true">
          <span className="project-reveal-scan" />
          <div className="project-reveal-panel">
            <span className="project-reveal-label">{project.number} — pod maską</span>
            <div className="project-reveal-bar" />
            <p className="project-reveal-desc">{project.reveal}</p>
            <div className="project-reveal-metrics">
              <div className="project-reveal-metric">
                <span className="project-reveal-metric-label">Rola</span>
                <span className="project-reveal-metric-value">{project.role}</span>
              </div>
              <div className="project-reveal-metric">
                <span className="project-reveal-metric-label">Stack</span>
                <span className="project-reveal-metric-value">{project.stack}</span>
              </div>
            </div>
            <span className="project-reveal-url">{urlLabel}</span>
          </div>
        </div>
      </div>

      {/* Stopka — zawsze widoczna */}
      <div className="project-card-foot">
        <div className="project-card-meta">
          <span className="project-card-number">{project.number}</span>
          <span className="project-card-subtitle">{project.subtitle}</span>
        </div>
        <div className="project-card-row">
          <h3 className="project-card-title rgb-split-target">{project.title}</h3>
          <span className="project-card-cta">Zobacz →</span>
        </div>
        <p className="project-card-desc">{project.description}</p>

        {/* Body widoczne tylko na dotyku (hover:none) */}
        <div className="project-card-body">
          <p className="project-card-body-desc">{project.reveal}</p>
          <div className="project-card-body-metrics">
            <div className="project-card-body-metric">
              <span>Rola</span>
              <span>{project.role}</span>
            </div>
            <div className="project-card-body-metric">
              <span>Stack</span>
              <span>{project.stack}</span>
            </div>
          </div>
          <span className="project-card-body-url">{urlLabel}</span>
        </div>
      </div>
    </a>
  );
}

export default function ProjectsSection() {
  return (
    <section className="section section--light projects" id="realizacje" data-guide="Realizacje">
      <div className="projects-header">
        <p className="label">Realizacje</p>
      </div>
      <div className="project-grid">
        {projects.map((project, i) => (
          <ProjectCard key={project.number} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
