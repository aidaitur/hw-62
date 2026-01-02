import { NavLink } from "react-router-dom";

const Toolbar = () => {
    return (
        <nav className="navbar navbar-expand navbar-dark bg-dark px-4">
            <span className="navbar-brand">MakeUp Shop</span>

            <ul className="navbar-nav ms-auto gap-3">
                <li className="nav-item">
                    <NavLink className="nav-link" to="/">
                        Home
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink className="nav-link" to="/about">
                        About
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink className="nav-link" to="/contacts">
                        Contacts
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
};

export default Toolbar;
