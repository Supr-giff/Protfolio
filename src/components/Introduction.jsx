import "./Introduction.css";
function Introduction({info}) {
    const { name, profession, description } = info;

    return (
        <div className = "introduction">
            <h1 className = "intro-name ">{name}</h1>
            <h2 className = "intro-profession">{profession}</h2>
            <p className = "intro-description">{description}</p>
        </div>
    );

}
export default Introduction;
