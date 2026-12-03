import { projects } from "../data/portfolio.js";

import ProjectCard from "../components/ProjectCard.jsx";

function Projects() {

    const myProjects = projects.map((project) => {
        return (
            <ProjectCard
                key={project.id}
                project={project}
            />
        );
    });

    return (
        <section>
            <h2>Projects</h2>
            <p>My software development projects.</p>
            {myProjects}
        </section>
    );
}

export default Projects;