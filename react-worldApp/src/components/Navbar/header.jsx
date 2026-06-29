import { NavLink } from "react-router-dom";
import "./Navbar.css";

export const Header = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">CountryApp</h2>

      <ul className="nav-links">
        <li>
          <NavLink to="/">Home</NavLink>
        </li>

        <li>
          <NavLink to="/about">About</NavLink>
        </li>

        <li>
          <NavLink to="/countries">Countries</NavLink>
        </li>

        <li>
          <NavLink to="/contact">Contact</NavLink>
        </li>
      </ul>
    </nav>
  );
};
