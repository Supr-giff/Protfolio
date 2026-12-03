function SkillCategory({ skill }) {

    const { category, technologies } = skill;

    return (
        <section>
            <h2>{category}</h2>
            <p>{technologies}</p>
        </section>
    );
}

export default SkillCategory;