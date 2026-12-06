function LanguageProficiency ({language}) {

    const { name, proficiency } = language;

    return (
        <article>
            <h3>{name}</h3>
            <p>{proficiency}</p>
        </article>
    );
}

export default LanguageProficiency;