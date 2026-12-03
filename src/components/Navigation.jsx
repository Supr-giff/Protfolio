import "./Navigation.css";
import { NavLink } from "react-router-dom";


function Navigation({items}) {

    const navigationButtons = items.map(item => {
        return (
            <NavLink
                key={item.id}
                to={item.path}
                className="navigation-button"
            >
                {item.label}
            </NavLink>
        );
    });

    return (
        <nav className="navigation">
            {navigationButtons}
        </nav>
    );
}

export default Navigation;