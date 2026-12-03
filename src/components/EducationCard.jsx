function EducationCard({ education }) {

    const {
        degree,
        university,
        location,
        expectedGraduation
        }= education;

    return (
        <article>
            <h2>{degree}</h2>
            <h3>{university}</h3>
            <p>{location}</p>
            <p>{expectedGraduation}</p>
        </article>

    );
}

export default EducationCard;