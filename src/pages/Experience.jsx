import ExperienceCard from "../components/ExperienceCard";
import { experiences } from "../data/portfolio.js";

function Experience() {

    const myExperiences = experiences.map(experience => (
        <ExperienceCard
            key={experience.id}
            experience={experience}
        />
    ));
    return (
        <section>
            <h2>Professional Experience</h2>
            <p>My professional software development experience.</p>

            {myExperiences}
        </section>
    );
}

export default Experience;