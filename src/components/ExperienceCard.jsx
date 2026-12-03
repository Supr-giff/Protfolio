import "./ExperienceCard.css";

function ExperienceCard({ experience }) {
    const {
        company,
        role,
        location,
        startDate,
        endDate,
        project,
        responsibilities,
        technologies
    } = experience;

    return (
        <article className = "experience-card">
            <h2>{role}</h2>
            <h3>{company}</h3>
            <p>{location}</p>
            <p>{startDate} - {endDate}</p>
            <p>Project: {project}</p>

            <div className="project-responsibilities">
                <p>Key Responsibilities</p>
                <ul>
                    {responsibilities.map(responsibility => (
                        <li key={responsibility}>
                            {responsibility}
                        </li>
                    ))}
                </ul>
            </div>

            <div className = "project-technologies">
                {technologies.map((technology) => (
                    <span key={technology}>
                        {technology}
                    </span>
                ))}
            </div>

        </article>
    )
}

export default ExperienceCard;