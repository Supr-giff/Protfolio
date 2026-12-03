import { Outlet } from "react-router-dom";
import Navigation from "./Navigation.jsx";
import SocialLinks from "./SocialLinks.jsx";
import { navigationItems, socialLinks } from "../data/portfolio.js";

function Layout() {
    return (
        <main className="portfolio">
            <Navigation items={navigationItems} />
            <Outlet />
            <SocialLinks links={socialLinks} />
        </main>
    );
}

export default Layout;