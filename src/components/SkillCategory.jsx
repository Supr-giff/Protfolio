function SkillCategory({ skill }) {

    const { category, technologies } = skill;

    return (
        <section>
            <h2>{category}</h2>
            <div className = "project-technologies">
                {technologies.map(technology => {
                   return (
                       <span key={technology}>
                        {technology}
                    </span>
                   );
                })}
            </div>
        </section>
    );
}

export default SkillCategory;