export default function About() {
  const techStack = [
    'Agentic AI',
    'Python',
    'Next.js',
    'FastAPI',
    'React',
    'RAG Systems',
    'MongoDB',
    'PostgreSQL',
    'Machine Learning',
    'Cloud & Git'
  ];

  return (
    <main className="page-content">
      <header className="page-header">
        <p className="section-kicker">ABOUT MUHAMMAD ALI</p>
        <h1>Agentic AI Engineer &amp; Full-Stack Web Developer</h1>
        <p className="bio-lead">
          I am a Computer Science student at IMSciences, Peshawar (GPA: 3.76), specializing in <strong>Agentic AI</strong>, machine learning, and scalable web platforms. I engineer intelligent systems that solve complex real-world challenges by blending autonomous AI agent workflows with modern full-stack web architecture.
        </p>
      </header>

      <section className="about-grid" aria-label="Personal details and background">
        {/* Education Section */}
        <div className="about-card">
          <h2>Education</h2>
          <div className="about-card-body">
            <h3>BS in Computer Science</h3>
            <p className="institution">IMSciences, Peshawar</p>
            <p className="gpa-badge">GPA: 3.76 / 4.00</p>
          </div>
        </div>

        {/* Leadership & Accomplishments */}
        <div className="about-card">
          <h2>Highlights &amp; Achievements</h2>
          <ul className="achievements-list">
            <li>
              <strong>Startup Leadership:</strong> Co-Founder of <em>The Career Bird</em> (Incubated at BIC IMSciences).
            </li>
            <li>
              <strong>National AI Hackathon (Atomcamp):</strong> Secured 2nd Place for engineering an AI customs intelligence &amp; agentic platform.
            </li>
            <li>
              <strong>Applied Research:</strong> Conducted multi-region PM2.5 atmospheric forecasting using LSTM and Random Forest models.
            </li>
          </ul>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="skills-section" aria-label="Technical skills and tools">
        <h2>Tech Stack &amp; Skills</h2>
        <ul className="skills-tags">
          {techStack.map((skill, index) => (
            <li key={index} className="tag skill-tag">
              {skill}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
