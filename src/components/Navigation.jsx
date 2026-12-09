import { NavLink } from "react-router";

function Navigation() {
    return (
        <nav>
            <NavLink to="/">Start</NavLink>
            <NavLink to="/presentations">Präsentationen</NavLink>
        </nav>
    );
}

export default Navigation;