// imported useState to manage the mobile menu open/closed state
import React, { useState } from "react";

// importing Link from react-router-dom
import { Link } from "react-router-dom";

// importing the custom css for ResponsiveNavbar
import "./ResponsiveNavbar.css";

// creating ResponsiveNavbar component
const ResponsiveNavbar = () => {
  //  state setup to track that if the mobile menu is open or closed
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // created a function to toggle the mobile menu visibility
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen); // flip the menu state between open and closed
  };

  // showing the navbar
  return (
    // main nav wrapper applying navbar styles
    <nav className="navbar">
      {/* div to center and organize the navbar content */}
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          TravisComponentLib
        </Link>
        {/* div for the menu links and mobile menu toggle */}
        <div className="navbar-menu">
          <div className="navbar-links">
            <Link to="/" className="navbar-link">
              Home
            </Link>

            <Link to="/docs" className="navbar-link">
              Documentation
            </Link>
          </div>
          {/* the hamburger menu icon for mobile devices, which triggers toggleMenu function on
          click */}
          <div className="navbar-mobile-menu" onClick={toggleMenu}>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </div>
        </div>
      </div>
      {/* conditionally rendering the mobile menu when isMenuOpen is true */}
      {isMenuOpen && (
        // Container for mobile menu links
        <div className="navbar-mobile-links">
          <Link
            to="/"
            className="navbar-mobile-link"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>

          <Link
            to="/docs"
            className="navbar-mobile-link"
            onClick={() => setIsMenuOpen(false)}
          >
            Documentation
          </Link>
        </div>
      )}
    </nav>
  );
};

// exporting ResponsiveNavbar component
export default ResponsiveNavbar;
