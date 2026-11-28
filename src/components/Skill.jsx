import "./Skill.css";
function Skill({data}) {

    const { name, level, since, isLearning } = data;
    let status;
    let statusClass;

    if ( isLearning  === true ) {
        status = 'In progress';
        statusClass = 'in-progress';
    } else if ( isLearning === false ) {
        status = 'Completed';
        statusClass = 'completed';
    } else {
        status = 'Status not specified';
        statusClass = 'unknown-status';
    }
    
    return (
        <div className = "skill-card">
            <h2 className = "highlighted">{name}</h2>
            <p>Level: {level}</p>
            <p>Learning since: {since}</p>
            <p className = {`skill-status ${statusClass}`}>{status}</p>
        </div>
    );
}
export default Skill;