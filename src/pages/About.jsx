import {aboutMe, education} from "../data/portfolio.js";
import AboutProfile from "../components/AboutProfile.jsx";
import EducationCard from "../components/EducationCard.jsx";

function About() {

    const myEducation = education.map((edu) => {
        return (
            <EducationCard
                key={edu.id}
                education={edu}
            />
        );
    })
    return (
        <section>
            <AboutProfile profile={aboutMe} />
            {myEducation}
        </section>
    );
}

export default About;