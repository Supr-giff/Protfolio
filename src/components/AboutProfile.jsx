function AboutProfile({ profile }) {

    const { description, careerGoal } = profile;


    return (
        <article>

            <h2>About Me</h2>
            <p>{description}</p>
            <p>{careerGoal}</p>

        </article>
    );
}

export default AboutProfile;