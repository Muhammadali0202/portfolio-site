import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main>
      <section className="hero" aria-label="Hero introduction">
        <p className="hero-role">Web Developer &amp; Computer Science Student</p>
        <h1>Muhammad Ali</h1>
        <p className="tagline">
          Crafting responsive, high-performance web experiences with modern code and clean design.
        </p>
        <div className="hero-actions">
          <Link to="/projects" className="btn" aria-label="Navigate to Projects page">
            View My Projects
          </Link>
          <Link to="/contact" className="btn btn-secondary" aria-label="Navigate to Contact page">
            Get in Touch
          </Link>
        </div>
      </section>
    </main>
  );
}
