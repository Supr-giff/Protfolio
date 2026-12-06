import {aboutMe, education, technicalSkills, languages} from "../data/portfolio.js";
import AboutProfile from "../components/AboutProfile.jsx";
import EducationCard from "../components/EducationCard.jsx";
import SkillCategory from "../components/SkillCategory.jsx";``
import LanguageProficiency from "../components/LanguageProficiency.jsx";

function About() {

    const myEducation = education.map((edu) => {
        return (
            <EducationCard
                key={edu.id}
                education={edu}
            />
        );
    })

    const myTechnicalSkills = technicalSkills.map((tech) => {
        return (
          <SkillCategory
            key={tech.id}
            skill={tech}
          />
        );
    })

    const myLanguage = languages.map(lang => {
        return (
            <LanguageProficiency
                key={lang.id}
                language={lang}
            />
        );
    })
    return (
        <section>
            <AboutProfile profile={aboutMe} />
            {myEducation}
            {myTechnicalSkills}
            {myLanguage}

        </section>
    );
}

export default About;