import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Mail } from 'lucide-react';
import { PRODUCT_ACTIONS } from '../config';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { getTechIcon } from '../data/techIcons';
import './Projects.css';

const projects = [
  {
    id: 'hambuscador',
    name: 'Hambuscador',
    category: 'Webapp + PWA · Foodtech',
    description:
      'Plataforma comunitaria mobile-first para descubrir, calificar y compartir hamburgueserías en todo Chile. Búsqueda geográfica con PostGIS, mapa interactivo con tiles vectoriales propios, reseñas con fotos, perfiles públicos, sistema de seguidores y notificaciones push. PWA instalable con share target. 1.481 locales aprobados en las 16 regiones.',
    tags: ['Next.js 15', 'React 19', 'TypeScript', 'PostgreSQL', 'PostGIS', 'Drizzle ORM', 'Auth.js', 'MapLibre', 'Cloudflare R2'],
    features: [
      'Búsqueda geo con PostGIS (ST_DWithin + índice GIST)',
      'Mapa con clusters branded y PMTiles self-hosted',
      'Reseñas con fotos, ratings y feed de notificaciones',
      'PWA instalable con Web Push y share target',
      'Claim flow: dueños reclaman y editan su local',
      'Panel admin con moderación, claims y analytics',
    ],
    platform: 'Webapp + PWA Nacional',
    logoSrc: '/hambuscador-logo.png',
    logoAlt: 'Logo de Hambuscador',
  },
  {
    id: 'nexo-fitness',
    name: 'Nexo Fitness',
    category: 'SaaS · Salud & Deporte',
    description:
      'Plataforma SaaS multitenant para administración integral de gimnasios. Múltiples tenants operando de forma aislada desde una misma instancia con gestión completa de clases, reservas, pagos y campañas de marketing.',
    tags: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'Stripe'],
    features: [
      'Dashboard con KPIs y alertas operativas',
      'Clases físicas, online e híbridas con reservas',
      'Planes de membresía y control de acceso',
      'Check-in físico y pagos integrados',
      'Campañas de email y WhatsApp marketing',
      'Reportes analíticos exportables',
    ],
    platform: 'Plataforma Web SaaS',
    logoSrc: '/nexo-fitness-logo.png',
    logoAlt: 'Logo de Nexo Fitness',
  },
  {
    id: 'nexo-pos',
    name: 'Nexo POS',
    category: 'Sistema de Ventas · Retail',
    description:
      'Sistema completo de punto de venta para minimarkets. Arquitectura multi-componente con app desktop Electron, app móvil PWA, panel de administración web, API backend y sincronización cloud opcional con Supabase.',
    tags: ['Electron', 'React', 'Expo', 'FastAPI', 'PostgreSQL', 'Supabase'],
    features: [
      'Caja POS desktop (Electron, Windows/Linux)',
      'App móvil PWA para tablet y celular',
      'Panel de administración web con reportes',
      'Integración Transbank POS SDK',
      'Licencias offline con activación segura',
      'Backup cloud automático vía Supabase',
    ],
    platform: 'Desktop + Mobile + Web',
    logoSrc: '/nexo-pos-logo.png',
    logoAlt: 'Logo de Nexo POS',
  },
  {
    id: 'nexo-factura',
    name: 'Nexo Factura',
    category: 'Facturación electrónica · SII Chile',
    description:
      'Plataforma de facturación electrónica (DTE) conforme al modelo del SII: facturas, boletas y notas de crédito/débito, con timbre TED, firma XMLDSig y envío al SII. Backend Java 21 / Spring Boot 3, frontend React y PostgreSQL. Gestión de folios (CAF), libros de compra/venta (IECV), RCOF y contingencia cuando el SII no está disponible. Multiempresa con certificado cifrado por emisor.',
    tags: ['Java 21', 'Spring Boot 3', 'React', 'TypeScript', 'PostgreSQL', 'Flyway', 'Docker'],
    features: [
      'Emisión de facturas, boletas y notas de crédito/débito',
      'Timbre TED, firma XMLDSig y envío al SII',
      'Folios CAF, libros IECV y reporte RCOF',
      'Contingencia con reintento individual y masivo',
      'Multiempresa con certificado PKCS#12 cifrado',
      'Validación XSD pre-firma y PDF con timbre PDF417',
    ],
    platform: 'Plataforma Web SaaS',
    logoSrc: '/nexo-factura-logo.png',
    logoAlt: 'Logo de Nexo Factura',
  },
  {
    id: 'nexocotiza',
    name: 'NexoCotiza',
    category: 'Webapp · Cotizaciones',
    description:
      'Herramienta web para crear cotizaciones profesionales y descargarlas en PDF o Word, 100% en el navegador. Sin registro y sin servidor: los datos de la empresa, el logo y el borrador viven en el dispositivo (IndexedDB). Pensada para pymes y freelancers en Chile, con CLP, RUT (módulo 11) e IVA tratados como ciudadanos de primera clase.',
    tags: ['Astro', 'React', 'TypeScript', 'TailwindCSS', 'IndexedDB', 'PWA'],
    features: [
      'Datos de empresa con logo y guardado local',
      'Tabla de ítems con neto, IVA y total automáticos',
      'RUT chileno validado (módulo 11) y formato CLP',
      'Exportación a PDF y a Word (.docx)',
      'Historial de cotizaciones en el navegador',
      'PWA instalable, funciona offline',
    ],
    platform: 'Webapp 100% en el navegador',
    logoSrc: '/nexocotiza-logo.png',
    logoAlt: 'Logo de NexoCotiza',
  },
  {
    id: 'nexo-transcriptor',
    name: 'Nexo Transcriptor',
    category: 'Webapp · Transcripción de audio',
    description:
      'Herramienta fullstack que transcribe audio a texto con Whisper (faster-whisper) y lo exporta a Word. Backend FastAPI con cola persistente Redis + Celery, progreso real por segmento y edición del texto en el navegador. Autohospedable con Docker: el audio se procesa en el servidor y se borra al terminar.',
    tags: ['React', 'TypeScript', 'FastAPI', 'faster-whisper', 'Redis', 'Celery', 'Docker'],
    features: [
      'Transcripción con Whisper (faster-whisper / CTranslate2)',
      'Cola persistente Redis + Celery, escalable por workers',
      'Progreso real por segmento con vista previa en vivo',
      'Edición del texto y exportación a Word (.docx)',
      'Cancelación y recuperación de trabajos',
      'Despliegue con Docker + Caddy (TLS automático)',
    ],
    platform: 'Webapp Fullstack (Docker)',
    logoSrc: '/nexo-transcriptor-logo.png',
    logoAlt: 'Logo de Nexo Transcriptor',
  },
  {
    id: 'fertomart-landing',
    name: 'Fertomart',
    category: 'Landing · Banquetería & Eventos',
    description:
      'Landing premium para una empresa de banquetería con 25 años de experiencia en la V Región. Galería con lightbox swipeable, reels de video estilo redes sociales, formulario que abre WhatsApp con la cotización armada, panel de reseñas Google y SEO local agresivo apuntado a Hijuelas, Quillota y toda la Quinta Región.',
    tags: ['Astro', 'TypeScript', 'CSS3', 'Vercel'],
    features: [
      'Hero full-screen con foto del cordero al palo',
      'Galería con carrusel mobile + lightbox con swipe',
      'Reels de video lazy-loaded por viewport',
      'Formulario → WhatsApp con mensaje listo',
      'Schema.org LocalBusiness + FAQ + VideoObject',
      'Panel de reseñas Google integrado',
    ],
    platform: 'Landing Page Corporativa',
    logoSrc: '/fertomart-logo.svg',
    logoAlt: 'Logo de Fertomart',
    logoBackground: '#0F0E0C',
  },
  {
    id: 'bugueno-hormigones',
    name: 'Bugueño Hormigones',
    category: 'Landing · Construcción',
    description:
      'Landing corporativa orientada a captar cotizaciones para una planta certificada de hormigón en Hijuelas, con foco en SEO local, confianza comercial y conversión desde WhatsApp para toda la Quinta Región.',
    tags: ['React', 'Vite', 'CSS3', 'WhatsApp'],
    features: [
      'Landing enfocada en cotización rápida',
      'Posicionamiento local para Hijuelas y Quinta Región',
      'Secciones de confianza para planta y hormigones certificados',
      'CTA directos a WhatsApp, teléfono y correo',
      'Galería de faenas, flota y proyectos ejecutados',
      'Cobertura regional y asesoría comercial visible',
    ],
    platform: 'Landing Page Corporativa',
    logoSrc: '/bugueno-hormigones-logo.png',
    logoAlt: 'Logo de Bugueño Hormigones',
    logoBackground: '#000000',
    logoPosition: 'left center',
  },
];

function WhatsAppIcon({ size = 16 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.8 11.8 0 0 0 12.09 0C5.58 0 .29 5.29.29 11.8c0 2.08.54 4.11 1.57 5.9L0 24l6.47-1.7a11.76 11.76 0 0 0 5.62 1.43h.01c6.51 0 11.8-5.29 11.8-11.8 0-3.15-1.23-6.11-3.38-8.45Zm-8.43 18.26h-.01a9.84 9.84 0 0 1-5.03-1.37l-.36-.21-3.84 1.01 1.03-3.74-.23-.38a9.86 9.86 0 0 1-1.51-5.25c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.14 1.03 7.01 2.9a9.86 9.86 0 0 1 2.9 7.01c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.41c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.17c-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.46-.89-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.22 1.35.19 1.86.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

const actionIcons = {
  email: Mail,
  external: ArrowUpRight,
  whatsapp: WhatsAppIcon,
};

function TechTag({ name }) {
  const iconUrl = getTechIcon(name);
  return (
    <span className="projects__tag">
      {iconUrl && (
        <img
          src={iconUrl}
          alt=""
          className="projects__tag-icon"
          width="14"
          height="14"
          loading="lazy"
          aria-hidden="true"
        />
      )}
      <span>{name}</span>
    </span>
  );
}

export default function Projects() {
  const [ref, visible] = useScrollAnimation();
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  // Trackea qué tarjeta es la "actual" según el scroll del carrusel.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const { scrollLeft, clientWidth, scrollWidth } = track;
      setCanPrev(scrollLeft > 8);
      setCanNext(scrollLeft + clientWidth < scrollWidth - 8);
      // Detecta la tarjeta más cercana al inicio del viewport
      const cards = Array.from(track.querySelectorAll('.projects__card'));
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const dist = Math.abs(card.offsetLeft - scrollLeft);
        if (dist < bestDist) {
          best = i;
          bestDist = dist;
        }
      });
      setActiveIndex(best);
    };
    update();
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      track.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const scrollTo = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelectorAll('.projects__card')[index];
    if (card) {
      track.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
    }
  };

  const handlePrev = () => scrollTo(Math.max(0, activeIndex - 1));
  const handleNext = () => scrollTo(Math.min(projects.length - 1, activeIndex + 1));

  return (
    <section id="proyectos" className="projects section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">03 — Proyectos</span>
          <h2 className="section-title">
            Lo que hemos <em>construido</em>.
          </h2>
          <p className="section-subtitle">
            Productos completos en producción — arquitectura, código y deploy
            hechos en casa, para clientes con necesidades reales.
          </p>
        </div>

        <div className={`projects__carousel ${visible ? 'visible' : ''}`} ref={ref}>
          <button
            type="button"
            className="projects__nav projects__nav--prev"
            onClick={handlePrev}
            disabled={!canPrev}
            aria-label="Proyecto anterior"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="projects__track" ref={trackRef} role="list">
            {projects.map((project, i) => {
              const actions = PRODUCT_ACTIONS[project.id] ?? [];

              return (
                <article
                  key={project.id}
                  id={project.id}
                  className="projects__card"
                  role="listitem"
                >
                  <div className="projects__card-header">
                    <div
                      className="projects__card-icon"
                      style={{ backgroundColor: project.logoBackground }}
                    >
                      <img
                        src={project.logoSrc}
                        alt={project.logoAlt}
                        className="projects__card-logo"
                        loading="lazy"
                        style={{ objectPosition: project.logoPosition }}
                      />
                    </div>
                    <span className="projects__card-category">{project.category}</span>
                  </div>

                  <div className="projects__card-body">
                    <h3 className="projects__card-title">{project.name}</h3>
                    <p className="projects__card-desc">{project.description}</p>

                    <ul className="projects__features">
                      {project.features.map((feature) => (
                        <li key={feature}>
                          <span className="projects__feature-mark" aria-hidden="true">+</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="projects__card-tags">
                      {project.tags.map((tag) => (
                        <TechTag key={tag} name={tag} />
                      ))}
                    </div>
                  </div>

                  <div className="projects__card-footer">
                    <span className="projects__platform">{project.platform}</span>
                    {actions.length ? (
                      <div className="projects__actions">
                        {actions.map((action) => {
                          const Icon = actionIcons[action.kind] || ArrowUpRight;

                          return (
                            <a
                              key={action.label}
                              href={action.url}
                              className="projects__access-link"
                              target={action.newTab ? '_blank' : undefined}
                              rel={action.newTab ? 'noopener noreferrer' : undefined}
                              aria-label={action.label}
                            >
                              {action.label}
                              <Icon size={14} />
                            </a>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="projects__nav projects__nav--next"
            onClick={handleNext}
            disabled={!canNext}
            aria-label="Proyecto siguiente"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="projects__dots" role="tablist" aria-label="Selector de proyecto">
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={`projects__dot ${i === activeIndex ? 'is-active' : ''}`}
              onClick={() => scrollTo(i)}
              aria-label={`Ir al proyecto ${p.name}`}
              aria-selected={i === activeIndex}
              role="tab"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
