import {Link, useParams} from 'react-router-dom';
import { projects } from '../data/portfolio.js';
function ProjectDetails() {
    const { id } = useParams();
    const project = projects.find(project => project.id === Number(id));

    if (!project) {
        return <p>Project not found.</p>
    }

    const {
        name,
        description,
        technologies,
        status,
        githubUrl,
        liveUrl
    } = project;

    return (
        <section>
            <h2>{name}</h2>
            <p>{description}</p>
            <p>{status}</p>

            <div className = "project-technologies">
                {technologies.map((technology) => (
                    <span key={technology}>
                        {technology}
                    </span>
                ))}
            </div>

            <div className="project-githubUrl">
                {githubUrl && (
                    <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View Source Code
                    </a>
                )}
            </div>

            <div className = "project-liveUrl">
                {liveUrl && (
                    <a
                        href={liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Live Demo
                    </a>
                )}
            </div>

            <Link to={"/projects"}>
                Back to projects
            </Link>

        </section>
    );
}

export default ProjectDetails;