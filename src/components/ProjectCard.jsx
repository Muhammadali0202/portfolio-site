export default function ProjectCard({ project }) {
  const { title, description, tags, link } = project;

  return (
    <article className="project-card" aria-labelledby={`project-title-${project.id}`}>
      <div className="project-card-header">
        <h2 id={`project-title-${project.id}`} className="project-title">
          {title}
        </h2>
      </div>
      <p className="project-description">{description}</p>
      {tags && tags.length > 0 && (
        <ul className="project-tags" aria-label={`Technologies used in ${title}`}>
          {tags.map((tag, index) => (
            <li key={index} className="tag">
              {tag}
            </li>
          ))}
        </ul>
      )}
      {link && (
        <div className="project-card-footer">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
            aria-label={`View ${title} project details on GitHub`}
          >
            View Project <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      )}
    </article>
  );
}
