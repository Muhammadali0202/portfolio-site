export default function About() {
  const techStack = [
    'Python',
    'Next.js',
    'React',
    'FastAPI',
    'JavaScript',
    'RAG Systems',
    'MongoDB',
    'PostgreSQL',
    'Machine Learning',
    'Cloud & Git'
  ];

  return (
    <main className="page-content">
      <header className="page-header">
        <h1>About Me</h1>
        <p className="bio-lead">
          I am a Computer Science student at IMSciences, Peshawar (GPA: 3.76), specializing in applied AI, machine learning, and scalable web platforms. I am passionate about building intelligent software that solves complex real-world problems.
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
              <strong>National AI Hackathon (Atomcamp):</strong> Secured 2nd Place for engineering an AI customs intelligence platform.
            </li>
            <li>
              <strong>Applied Research:</strong> Conducted multi-region PM2.5 air quality forecasting using LSTM and Random Forest models.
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
