import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink
        to="/"
        end
        className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
      >
        Home
      </NavLink>
      <NavLink
        to="/projects"
        className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
      >
        Projects
      </NavLink>
    </nav>
  );
}

export default Navbar;
