import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main>
      <section className="hero" aria-label="Hero introduction">
        <h1>Alex Morgan</h1>
        <p className="tagline">Building digital products with clean architecture and modern user experiences.</p>
        <Link to="/projects" className="btn" aria-label="Navigate to Projects page">
          View Projects
        </Link>
      </section>
    </main>
  );
}
