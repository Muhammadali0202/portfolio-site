import ProjectCard from '../components/ProjectCard';
import projectsData from '../data/projects.json';

export default function Projects() {
  return (
    <main className="page-content">
      <header className="page-header">
        <h1>Projects</h1>
        <p>A selection of recent projects and open-source contributions.</p>
      </header>
      
      <section className="projects-grid" aria-label="Projects showcase">
        {projectsData.map((project) => (
          <ProjectCard key={project.id || project.title} project={project} />
        ))}
      </section>
    </main>
  );
}
