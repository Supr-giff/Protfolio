import "./Navigation.css";


function Navigation({items, onSelect}) {

    function handleNavigationClick(label) {
        onSelect(label);
        console.log(`Selected section: ${label}`);
    }

    const navigationButtons = items.map(item => {
        return (
            <button
                key={item.id}
                className="navigation-button"
                onClick={() => handleNavigationClick(item.label)}
            >
                {item.label}
            </button>
        );
    });

    return (
        <nav className="navigation">
            {navigationButtons}
        </nav>
    );
}

export default Navigation;