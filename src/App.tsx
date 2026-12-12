import { useState } from "react";
import hackcisCertificate from "./assets/tercer_puesto.png";
import profileImage from "./assets/yo.png";
import powerBiCertificate from "./assets/POWERBI.png";
import dataEngineeringCertificate from "./assets/ingdatos.png";
import epidemiologyDashboard from "./assets/dashboard_powerbi.png";
import sentinelArchitecture from "./assets/aws_sentinel.png";
import energyPitch from "./assets/pitch.png";
import untLogo from "./assets/UNT.png";


type IconProps = { className?: string };

const GithubIcon = ({ className = "icon" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 .8a11.4 11.4 0 0 0-3.6 22.2c.6.1.8-.2.8-.5v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6a4.7 4.7 0 0 1 1.2-3.2c-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.9.1 3.2a4.7 4.7 0 0 1 1.2 3.2c0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.6.8.5A11.4 11.4 0 0 0 12 .8Z"
    />
  </svg>
);

const LinkedinIcon = ({ className = "icon" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M20.5 2H3.5A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9.5h3V19ZM6.5 8.2a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V19h-3V9.5h2.9v1.3c.4-.8 1.4-1.6 2.8-1.6 3 0 3.6 2 3.6 4.6V19Z"
    />
  </svg>
);

const ArrowUpRight = ({ className = "icon" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M7 17 17 7M8 7h9v9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MenuIcon = ({ className = "icon" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M4 7h16M4 12h16M4 17h16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const stack = [
  ["Py", "Python", "python"],
  ["SQL", "SQL", "blue"],
  ["▥", "Power BI", "gold"],
  ["M", "MLflow", "cyan"],
  ["Pt", "PyTorch", "coral"],
  ["sk", "Scikit-learn", "blue"],
  ["▣", "Docker", "cyan"],
  ["API", "FastAPI", "teal"],
  ["Pg", "PostgreSQL", "blue"],
  ["Sp", "Spark / PySpark", "coral"],
  ["⌘", "Git", "gold"],
  ["$_", "Linux", "dark"],
];

type Milestone = {
  year: string;
  type: string;
  title: string;
  description: string;
  code: string;
  color: string;
  image?: string;
  imageAlt?: string;
};

const milestones: Milestone[] = [
  {
    year: "2026",
    type: "Hackathon - Universidad Nacional de Ingeniería",
    title: "HACK[CIS] UNI 2026, IA & Energía - Tercer puesto",
    description:
      "Tercer puesto en la competencia de innovación aplicada a energía, con un Agente de IA que analiza el consumo eléctrico de locales comerciales y explica, a gerentes sin formación técnica, dónde se está perdiendo dinero y qué hacer al respecto. .",
    code: "AI AGENTS / 04",
    color: "cyan",
    image: hackcisCertificate,
    imageAlt: "Certificado del tercer puesto en HACK[CIS] UNI 2026",
  },
  {
    year: "2025",
    type: "Certificación",
    title: "Ingeniería de Datos - GEM",
    description:
      "✅ Desarrollo de modelos de Machine Learning con Python.                      ✅ Ecosistema Hadoop (HDFS, MapReduce) y Apache Spark (SQL, MLlib, Streaming).                                                                    ✅ Implementación de arquitecturas de mensajería y transmisión de datos en tiempo real con Apache Kafka.                                                                        ✅ Automatización de extracción de datos (Web Scraping/RPA) y despliegue de servicios en Cloud Computing (Azure, AWS).                            ✅Procesos ETL, modelado de datos y visualización avanzada (Dashboards/DAX) con Power BI",
    code: "DE / 03",
    color: "blue",
    image: dataEngineeringCertificate,
    imageAlt: "Certificado de especialización en Ingeniería de Datos de GEM",
  },
  {
    year: "2025",
    type: "Certificación - Econodata",
    title: "Análisis de datos con Power BI",
    description:
      "Certificación en Análisis de Datos con Power BI (120h) por Econodata y la Cámara de Comercio de Lima. Aprendí transformación de datos, creación de dashboards, DAX, lenguaje M, y uso de herramientas como Power BI, SQL Server, Excel, Access, SharePoint y DAX Studio. Capacitado para diseñar soluciones visuales e impulsar decisiones basadas en datos.",
    code: "BI / 02",
    color: "gold",
    image: powerBiCertificate,
    imageAlt: "Certificado de Análisis de Datos con Power BI de Econodata",
  },
  {
    year: "2021",
    type: "Universidad",
    title: "Economía - Universidad Nacional de Trujillo",
    description:
      "Licenciatura en Economía por la Universidad Nacional de Trujillo, con formación en análisis económico, estadística y econometría. Adquirí habilidades para interpretar datos económicos, realizar investigaciones y aplicar modelos cuantitativos para la toma de decisiones en el ámbito económico y financiero.",
    code: "ST / 01",
    color: "coral",
    image: untLogo,
    imageAlt: "Emblema de la Universidad Nacional de Trujillo",
  },
];

type Project = {
  number: string;
  title: string;
  description: string;
  tags: string[];
  kind: "energy" | "sentinel" | "siea";
  accent: "blue" | "gold" | "cyan";
  linkUrl?: string;
  linkLabel?: string;
  image?: string;
  imageAlt?: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "Agente Verificable de Auditoría Energética",
    description:
      "Tercer puesto en HACK[CIS] UNI. Audita telemetría, recibos y planos DXF con verificación determinista. En 18 ejecuciones logró 100% de precisión, 94% de recall, cero cifras inventadas y detectó S/ 12.802,76 al año en ahorros.",
    tags: ["Python", "LLM local 9B", "Pytest · 98%", "DXF/OCR", "Determinista"],
    kind: "energy",
    accent: "blue",
    linkUrl: "https://github.com/JPretellEco/Agente_Energia_Zeia_Hackathon_UNI",
    image: energyPitch,
    imageAlt: "Pitch del equipo Software Factory para el reto de IA y Energía",
  },
  {
    number: "02",
    title: "SentinelMonitorIA — Plataforma Multi-Tenant de Observabilidad y AIOps",
    description:
      "Plataforma AIOps multi-tenant en AWS (us-east-1), con 23 fases CloudFormation, ingesta HTTP 202 por Redis Streams y workers privados. Incluye Lex V2 por organización, JWT/API keys con scopes y acceso EC2 vía SSM, sin SSH.",
    tags: [
      "ECS Fargate ARM64",
      "RDS · Redis TLS",
      "Lex V2",
      "CloudFormation",
      "FastAPI · React",
      "Secrets Manager",
    ],
    kind: "sentinel",
    accent: "gold",
    image: sentinelArchitecture,
    imageAlt: "Diagrama de arquitectura AWS de SentinelMonitorIA",
  },
  {
    number: "03",
    title: "Sistema de Inteligencia Epidemiológica y Alerta Temprana (SIEA-Piura)",
    description:
      "ETL de 47.389 notificaciones (252.517 casos EDA, 2020–2024): 96,92% match RENIPRESS y georreferenciación completa de 451 EESS en 65 distritos. Ridge-FE + GBDT con NASA POWER logró MAE 5,18 (−5,13% vs. persistencia) y apoya 7.059 sobres SRO preventivos.",
    tags: ["Python", "Ridge-FE", "GBDT", "NASA POWER API", "Power BI"],
    kind: "siea",
    accent: "cyan",
    linkUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiMTA2MGM5N2UtYmIxOC00MzNjLWExNDItNzk5MTUxMmZmODViIiwidCI6Ijc1MDRlMzE4LThlMWUtNGQ1NS1iZmZkLTg3NWI0ZGVlODI2MCIsImMiOjl9",
    linkLabel: "Microsoft Power BI",
    image: epidemiologyDashboard,
    imageAlt: "Dashboard de Datathon Conovatec con indicadores epidemiológicos de Piura",
  },
];

const posts = [
  {
    embedUrl:
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7373016873703096320?collapsed=1",
    height: 625,
    title: "AWS AI & ML Scholars",
    summary:
      "Fui seleccionado entre 1.500 estudiantes a nivel mundial para avanzar en el programa AWS AI & ML Scholars.",
  },
  {
    embedUrl:
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7298435287259439105?collapsed=1",
    height: 539,
    title: "Python vs. R en Economía",
    summary:
      "Una reflexión sobre cómo Python y R están transformando el análisis de datos y la formación en Economía.",
  },
  {
    embedUrl:
      "https://www.linkedin.com/embed/feed/update/urn:li:share:7296793908427051008?collapsed=1",
    height: 667,
    title: "Economía, econometría y programación",
    summary:
      "Por qué combinar econometría, Big Data y machine learning abre nuevas posibilidades para los economistas.",
  },
];

function ProjectVisual({ kind }: { kind: "energy" | "sentinel" | "siea" }) {
  if (kind === "energy") {
    return (
      <div className="visual forecast-visual" aria-hidden="true">
        <div className="visual-top">
          <span>ENERGY_AUDIT</span>
          <span>S/ 12.802,76 / AÑO</span>
        </div>
        <svg viewBox="0 0 420 160" preserveAspectRatio="none">
          <path className="grid-line" d="M0 32h420M0 76h420M0 120h420" />
          <path
            className="area"
            d="M0 132 38 117 80 124 120 90 160 101 200 70 240 78 280 39 320 58 365 27 420 36V160H0Z"
          />
          <path
            className="line"
            d="M0 132 38 117 80 124 120 90 160 101 200 70 240 78 280 39 320 58 365 27 420 36"
          />
          <path className="prediction" d="M280 39 320 50 365 23 420 29" />
        </svg>
      </div>
    );
  }
  if (kind === "sentinel") {
    return (
      <div className="visual data-visual" aria-hidden="true">
        <div className="node source">HTTP</div>
        <span className="connector" />
        <div className="node process">REDIS</div>
        <span className="connector" />
        <div className="node output">AIOPS</div>
        <div className="status-line">
          <i /> HTTP 202 · AWS us-east-1
        </div>
      </div>
    );
  }
  return (
    <div className="visual data-visual" aria-hidden="true">
      <div className="node source">EDA</div>
      <span className="connector" />
      <div className="node process">NASA</div>
      <span className="connector" />
      <div className="node output">POWER BI</div>
      <div className="status-line">
        <i /> 47.389 notificaciones · 7.059 sobres SRO
      </div>
    </div>
  );
}

export default function App() {
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const selected = milestones[activeMilestone];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="JPretellML, inicio">
          <span className="brand-mark">JP</span>
          <span>
            JPretell<span className="brand-accent">ML</span>
          </span>
        </a>

        <nav className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Navegación principal">
          <a href="#inicio" onClick={closeMenu}>
            Inicio
          </a>
          <a href="#trayectoria" onClick={closeMenu}>
            Trayectoria
          </a>
          <a href="#proyectos" onClick={closeMenu}>
            Proyectos
          </a>
          <a href="#blog" onClick={closeMenu}>
            Blog
          </a>
        </nav>

        <div className="header-actions">
          <a
            href="https://www.linkedin.com/in/jefferssonpretell/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn de Jeffersson Pretell"
          >
            <LinkedinIcon />
          </a>
          <a
            href="https://github.com/JPretellEco"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub de JPretellEco"
          >
            <GithubIcon />
          </a>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Abrir menú"
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="inicio">
          <div className="portrait-wrap">
            <div className="portrait-orbit orbit-one" />
            <div className="portrait-orbit orbit-two" />
            <div className="portrait">
              <img className="portrait-image" src={profileImage} alt="Retrato de Jeffersson Pretell" />
              <span className="portrait-label">PROFILE_01</span>
            </div>
            <div className="availability">
              <i /> Disponible para practicas pre profesionales.
            </div>
          </div>

          <div className="hero-copy">
            <div className="eyebrow">
              <span>ML ENGINEERING</span>
              <i /> TRUJILLO, PE
            </div>
            <h1>
              JEFFERSSON
              <br />
              PRETELL <em>VELÁSQUEZ</em>
            </h1>
            <p className="role">
              Aspirante a Machine Learning Engineer <span>·</span> Data &amp; Applied Systems
            </p>
            <p className="hero-description">
              Transformo datos en modelos y flujos que se integran dentro de productos y sistemas
              activos. Combino criterio analítico y enfoque de ingeniería para que los resultados no
              se queden en un reporte, sino que funcionen donde realmente se necesitan.
            </p>
            <div className="hero-links">
              <a className="primary-link" href="#proyectos">
                Explorar proyectos <ArrowUpRight />
              </a>
              <a className="text-link" href="#trayectoria">
                Ver trayectoria <span>↓</span>
              </a>
            </div>
          </div>
        </section>

        <section className="stack-section" aria-label="Stack tecnológico">
          <div className="stack-label">
            <span>STACK</span>
            <small>Herramientas que conectan ideas con sistemas</small>
          </div>
          <div className="marquee">
            <div className="marquee-track">
              {[...stack, ...stack].map(([short, name, color], index) => (
                <div className="stack-pill" key={`${name}-${index}`}>
                  <span className={`stack-icon ${color}`}>{short}</span>
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-wrap" id="trayectoria">
          <div className="section-heading">
            <div>
              <span className="section-index">01 / FORMACIÓN</span>
              <h2>
                Trayectoria <em>académica</em>
              </h2>
            </div>
            <p>
              Una ruta de aprendizaje continuo entre el análisis, la ingeniería y los sistemas
              aplicados.
            </p>
          </div>

          <div className="timeline-layout">
            <div className="timeline" role="tablist" aria-label="Hitos académicos">
              {milestones.map((item, index) => (
                <button
                  className={activeMilestone === index ? "timeline-item active" : "timeline-item"}
                  key={item.year}
                  onClick={() => setActiveMilestone(index)}
                  role="tab"
                  aria-selected={activeMilestone === index}
                >
                  <span className="timeline-year">{item.year}</span>
                  <span className={`timeline-node ${item.color}`} />
                  <span className="timeline-content">
                    <small>{item.type}</small>
                    <strong>{item.title}</strong>
                  </span>
                  <ArrowUpRight />
                </button>
              ))}
            </div>

            <article className={`milestone-card${selected.image ? " image-card" : ""}`}>
              <div
                className={`milestone-art ${selected.color}${selected.image ? " image" : ""}${selected.year === "2021" ? " university-logo" : ""}`}
              >
                {selected.image ? (
                  <img
                    className="milestone-image"
                    src={selected.image}
                    alt={selected.imageAlt ?? selected.title}
                  />
                ) : (
                  <>
                    <div className="art-grid" />
                    <div className="art-axis x" />
                    <div className="art-axis y" />
                    <div className="art-orb one" />
                    <div className="art-orb two" />
                    <div className="art-orb three" />
                    <span className="art-code">{selected.code}</span>
                    <span className="art-caption">APPLIED LEARNING SYSTEM</span>
                  </>
                )}
              </div>
              <div className="milestone-info">
                <div className="milestone-meta">
                  <span>{selected.type}</span>
                  <b>{selected.year}</b>
                </div>
                <h3>{selected.title}</h3>
                <p>{selected.description}</p>
              </div>
            </article>
          </div>
        </section>

        <section className="section projects-section" id="proyectos">
          <div className="section-wrap">
            <div className="section-heading projects-heading">
              <div>
                <span className="section-index">02 / TRABAJO SELECCIONADO</span>
                <h2>Proyectos</h2>
              </div>
              <a
                href="https://github.com/JPretellEco"
                target="_blank"
                rel="noreferrer"
                className="view-all"
              >
                Ver todos en GitHub <GithubIcon />
              </a>
            </div>
            <div className="projects-grid">
              {projects.map((project) => (
                <article
                  className={`project-card accent-${project.accent}${project.image ? " project-image-card" : ""}`}
                  key={project.title}
                >
                  <div className="project-card-top">
                    <span>{project.number}</span>
                    <small>CASE STUDY</small>
                  </div>
                  {project.image ? (
                    <div className="project-image-visual">
                      <img
                        className="project-image"
                        src={project.image}
                        alt={project.imageAlt ?? project.title}
                      />
                    </div>
                  ) : (
                    <ProjectVisual kind={project.kind} />
                  )}
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <a
                      href={project.linkUrl ?? "https://github.com/JPretellEco"}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {project.linkLabel ?? "Abrir repositorio"} <ArrowUpRight />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-wrap" id="blog">
          <div className="section-heading">
            <div>
              <span className="section-index">03 / IDEAS EN PROCESO</span>
              <h2>
                Post en <em>LinkedIn</em>
              </h2>
            </div>
            <p>
              Notas breves sobre modelos, datos y las decisiones de ingeniería que hacen que un
              sistema funcione.
            </p>
          </div>
          <div className="posts-grid">
            {posts.map((post, index) => (
              <article className="post-card" key={post.embedUrl}>
                <div className="post-fallback">
                  <span>LINKEDIN · PUBLICACIÓN 0{index + 1}</span>
                  <h3>{post.title}</h3>
                  <p>{post.summary}</p>
                </div>
                <a className="post-open-link" href={post.embedUrl} target="_blank" rel="noreferrer">
                  Abrir publicación en LinkedIn <ArrowUpRight />
                </a>
                <details className="post-embed" open>
                  <summary>Ver publicación incrustada</summary>
                  <iframe
                    src={post.embedUrl}
                    title={`Publicación ${index + 1} de Jeffersson Pretell en LinkedIn`}
                    width="504"
                    height={post.height}
                    allowFullScreen
                  />
                </details>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div className="section-wrap footer-inner">
          <div>
            <a className="brand" href="#inicio">
              <span className="brand-mark">JP</span>
              <span>
                JPretell<span className="brand-accent">ML</span>
              </span>
            </a>
            <p>Datos que aprenden. Sistemas que funcionan.</p>
          </div>
          <div className="footer-meta">
            <span>
              TRUJILLO, PERÚ · <i /> 2026
            </span>
            <a href="mailto:hello@jpretellml.dev">
              CONVERSEMOS <ArrowUpRight />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
