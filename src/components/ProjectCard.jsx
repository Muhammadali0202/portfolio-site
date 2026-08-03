export default function ProjectCard({ project }) {
  const { title, role, description, tags, link } = project;

  return (
    <article className="project-card" aria-labelledby={`project-title-${project.id}`}>
      <div className="project-card-header">
        <h3 id={`project-title-${project.id}`} className="project-title">
          {title}
        </h3>
        {role && <div className="project-role-badge">Role: {role}</div>}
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
            aria-label={`View ${title} project on GitHub`}
          >
            View Project <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      )}
    </article>
  );
}
