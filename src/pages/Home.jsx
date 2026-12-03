import Introduction from '../components/Introduction.jsx';
import { personalInfo } from '../data/portfolio.js';

function Home() {
    return (
        <Introduction info={personalInfo} />
    );
}

export default Home;