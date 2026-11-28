import './App.css'
import Introduction from "./components/Introduction.jsx";
import { personalInfo } from "./data/portfolio.js";

function App() {
    return (
        <main className="portfolio">
          <Introduction info={personalInfo} />
        </main>
  );
}

export default App;
