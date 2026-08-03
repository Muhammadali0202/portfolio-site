import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import CircuitConnector from '../components/CircuitConnector';
import projectsData from '../data/projects.json';

export default function Home() {
  const techStack = [
    'Agentic AI',
    'Cloud Infrastructure',
    'Python',
    'Next.js',
    'FastAPI',
    'React',
    'RAG Systems',
    'MongoDB',
    'PostgreSQL',
    'Machine Learning',
    'Git'
  ];

  return (
    <main>
      {/* ══════════ HERO SECTION ══════════ */}
      <section className="hero" aria-label="Introduction hero">
        <div className="hero-content">
          <div className="status-pill">
            <span className="status-dot"></span>
            Agentic AI Engineer &amp; Full-Stack Web Developer
          </div>

          <h1>
            Architecting Autonomous AI Agents <br />
            <span className="gradient-text">&amp; Scalable Web Platforms.</span>
          </h1>

          <p className="hero-sub">
            Hi, I&apos;m <strong>Muhammad Ali</strong> — CS Student at IMSciences (GPA: 3.76), Co-Founder of <em>The Career Bird</em>, and 2nd Place National AI Hackathon Winner. I bridge the gap between cutting-edge Agentic AI workflows, Cloud infrastructure, and high-performance web applications.
          </p>

          <div className="hero-actions">
            <Link to="/projects" className="btn btn-primary" aria-label="Explore Projects">
              Explore Projects &rarr;
            </Link>
            <Link to="/contact" className="btn btn-secondary" aria-label="Get in Touch">
              Get in Touch
            </Link>
            <a
              href="https://github.com/Muhammadali0202"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        {/* Senthora Interactive Chip Box */}
        <div className="hero-visual">
          <div className="senthora-chip-box">
            <div className="chip-header">
              <span className="chip-title">
                AGENTIC AI CORE
              </span>
              <span className="chip-badge">ACTIVE</span>
            </div>

            <div className="chip-stats">
              <div className="stat-item">
                <span className="label">Primary Focus:</span>
                <span className="value lavender-text">Agentic AI &amp; Web Dev</span>
              </div>
              <div className="stat-item">
                <span className="label">Institution:</span>
                <span className="value">IMSciences, Peshawar</span>
              </div>
              <div className="stat-item">
                <span className="label">Academic GPA:</span>
                <span className="value lavender-text">3.76 / 4.00</span>
              </div>
              <div className="stat-item">
                <span className="label">National AI Hackathon:</span>
                <span className="value">2nd Place (Cloud Lead)</span>
              </div>
              <div className="stat-item">
                <span className="label">Startup Venture:</span>
                <span className="value">The Career Bird</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Senthora Circuit Connector 1 */}
      <CircuitConnector variant="curved-left" />

      {/* ══════════ PUNCHLINE STATEMENT BANNER ══════════ */}
      <section className="statement-section" aria-label="Core mission statement">
        <p className="section-kicker">MISSION &amp; PHILOSOPHY</p>
        <blockquote className="statement-text">
          &ldquo;Passionate about engineering software that solves complex real-world problems — from autonomous agentic AI intelligence to multi-region predictive atmospheric modeling.&rdquo;
        </blockquote>
      </section>

      {/* Animated Senthora Circuit Connector 2 */}
      <CircuitConnector variant="curved-right" />

      {/* ══════════ 4-STEP TRACK RECORD (EXPERIENCE TIMELINE) ══════════ */}
      <section className="timeline-section" aria-label="Highlights and Experience">
        <p className="section-kicker">TRACK RECORD</p>
        <h2>Engineering Impact &amp; Specializations</h2>
        <div className="neon-gradient-line"></div>

        <div className="timeline-grid">
          <div className="timeline-card">
            <span className="step-number">01 / AGENTIC AI &amp; SYSTEMS</span>
            <h3>Autonomous AI Workflows</h3>
            <p>Developing context-aware AI agents, RAG systems, and FastAPI microservices designed for complex reasoning tasks.</p>
          </div>

          <div className="timeline-card">
            <span className="step-number">02 / STARTUP LEADERSHIP</span>
            <h3>The Career Bird</h3>
            <p>Co-Founder of an incubator startup platform at BIC IMSciences focused on career growth and automated student guidance.</p>
          </div>

          <div className="timeline-card">
            <span className="step-number">03 / HACKATHON WINNER (CLOUD)</span>
            <h3>AI Customs Intelligence</h3>
            <p>Secured 2nd Place at National AI Hackathon (Atomcamp) as Cloud Infrastructure Specialist for an AI customs platform.</p>
          </div>

          <div className="timeline-card">
            <span className="step-number">04 / ACADEMIC EXCELLENCE</span>
            <h3>IMSciences, Peshawar</h3>
            <p>Maintaining a 3.76 GPA in Computer Science specializing in Applied AI, Machine Learning, and Web Platforms.</p>
          </div>
        </div>
      </section>

      {/* Animated Senthora Circuit Connector 3 */}
      <CircuitConnector variant="straight" />

      {/* ══════════ FEATURED PROJECTS ══════════ */}
      <section className="featured-projects-section" aria-label="Featured projects">
        <p className="section-kicker">UNDER THE HOOD</p>
        <h2>Featured Projects &amp; Innovations</h2>
        <div className="neon-gradient-line"></div>

        <div className="projects-grid">
          {projectsData.map((project) => (
            <ProjectCard key={project.id || project.title} project={project} />
          ))}
        </div>
      </section>

      {/* Animated Senthora Circuit Connector 4 */}
      <CircuitConnector variant="curved-left" />

      {/* ══════════ TECH STACK & SKILLS ══════════ */}
      <section className="skills-section" aria-label="Tech stack skills">
        <p className="section-kicker">TECHNICAL STACK</p>
        <h2>Technologies &amp; Systems</h2>

        <ul className="skills-tags">
          {techStack.map((skill, index) => (
            <li key={index} className="skill-tag">
              {skill}
            </li>
          ))}
        </ul>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer className="senthora-footer">
        <div className="footer-content">
          <div className="footer-brand">Muhammad Ali &mdash; Agentic AI Engineer &amp; Full-Stack Web Developer</div>
          <p>© {new Date().getFullYear()} Muhammad Ali. Built with React &amp; Vite.</p>
        </div>
      </footer>
    </main>
  );
}
