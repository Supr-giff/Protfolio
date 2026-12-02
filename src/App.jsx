import './App.css'
import { useState } from "react";
import Introduction from "./components/Introduction.jsx";
import {personalInfo, navigationItems, socialLinks} from "./data/portfolio.js";
import Navigation from "./components/Navigation.jsx";
import SocialLinks from "./components/SocialLinks.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";

function App() {

    const [selectedSection, setSelectedSection] = useState(null);
    return (
        <main className="portfolio">
          <Introduction info={personalInfo} />
            <Navigation
                items={navigationItems}
                onSelect={setSelectedSection}
            />

            {selectedSection === "Projects" && <Projects />}
            {selectedSection === "Experience" && <Experience />}
            {selectedSection === "About" && <About />}
            {selectedSection === "Contact" && <Contact />}

            <SocialLinks links={socialLinks} />

        </main>

  );
}

export default App;
