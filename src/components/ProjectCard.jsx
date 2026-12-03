import { Link } from "react-router-dom";
import "./ProjectCard.css";
function ProjectCard({ project }) {
    const { id, name, description, technologies, status } = project;

    return (
        <article className = "project-card">
            <h2>{name}</h2>
            <p>{description}</p>
            <p className="project-status">{status}</p>

            <div className = "project-technologies">
                {technologies.map((technology) => (
                    <span key={technology}>
                        {technology}
                    </span>
                ))}
            </div>

            <Link to={`/projects/${id}`}>
                View Project
            </Link>
        </article>
    );
}

export default ProjectCard;