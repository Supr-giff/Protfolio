import './App.css'
import Projects from "./pages/Projects.jsx";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Layout from "./components/Layout.jsx";
import ProjectDetails from "./pages/ProjectDetails.jsx";
import NotFound from "./pages/NotFound.jsx";
import Experience from "./pages/Experience.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";


function App() {

    return (
        <Routes>
            <Route path="/" element={<Layout />} >

                <Route index element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="projects/:id" element={<ProjectDetails />} />
                <Route path="*" element={<NotFound />} />
                <Route path="experience" element={<Experience />} />
                <Route path="about" element={<About />} />
                <Route path="contact" element={<Contact />} />
                
            </Route>
        </Routes>
  );
}

export default App;
