// importing useState, useEffect, and useRef for state management, side effects, and DOM references
import React, { useState, useEffect, useRef } from "react";

// importing Link, Outlet, and useLocation from react-router-dom for navigation and routing
import { Link, Outlet, useLocation } from "react-router-dom";

// importing Documentation.css for styling
import "./Documentation.css";

// creating the Documentation component
const Documentation = () => {
  // setting up state to track whether the mobile dropdown menu is open
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // using useLocation to track the current URL path
  const location = useLocation();

  // creating a ref to track the dropdown element for click-outside detection
  const dropdownRef = useRef(null);

  // was planning to add a loading indicator
  // const [isLoading, setIsLoading] = useState(false);

  // creating an array of components with their names, paths, and descriptions
  const components = [
    {
      name: "ResponsiveNavbar",
      path: "/docs/responsivenavbar",
      description: "Responsive navigation component",
    },
    {
      name: "HeroSection",
      path: "/docs/herosection",
      description: "Hero slider with carousel functionality",
    },
    {
      name: "TicketCards",
      path: "/docs/ticketcards",
      description: "Card components for ticket display",
    },
    {
      name: "ImageGallery",
      path: "/docs/imagegallery",
      description: "Responsive image gallery grid",
    },
    {
      name: "CustomButton",
      path: "/docs/custombutton",
      description: "Customizable button component",
    },
    {
      name: "ResponsiveFooter",
      path: "/docs/responsivefooter",
      description: "Responsive footer with links",
    },
  ];

  // created a function to toggle the dropdown menu's visibility
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  // creating a function to get the name of the current component based on the URL path
  const getCurrentComponentName = () => {
    const currentComponent = components.find(
      (comp) => comp.path === location.pathname
    );
    return currentComponent ? currentComponent.name : null;
  };

  // getting the current component name
  const currentComponentName = getCurrentComponentName();

  // setting up effect to close dropdown when clicking outside
  useEffect(() => {
    // creating a handler to check if click is outside the dropdown
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    // adding event listener for clicks
    document.addEventListener("mousedown", handleClickOutside);
    // cleaning up event listener on component unmount
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // showing the documentation page
  return (
    // created a main wrapper for the documentation page
    <div className="documentation">
      <div className="docs-container">
        <aside className="docs-sidebar">
          <div className="sidebar-header">
            <h3 className="sidebar-title">Components</h3>
          </div>
          <nav className="sidebar-nav">
            <ul className="sidebar-list">
              {components.map((component) => (
                // list item for each component
                <li key={component.name} className="sidebar-item">
                  {/* link to the component's documentation page */}
                  <Link
                    to={component.path}
                    className={`sidebar-link ${
                      location.pathname === component.path ? "active" : ""
                    }`}
                  >
                    {component.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        {/* main content area */}
        <main className="docs-main">
          <div className="docs-header">
            <h1 className="docs-title">Documentation</h1>
            <div className="docs-dropdown" ref={dropdownRef}>
              <button className="dropdown-toggle" onClick={toggleDropdown}>
                {currentComponentName
                  ? `Components - ${currentComponentName}`
                  : "Components"}
                <span
                  className={`dropdown-arrow ${isDropdownOpen ? "open" : ""}`}
                >
                  ▼
                </span>
              </button>
              {/*  conditionally rendering the dropdown menu */}
              {isDropdownOpen && (
                // container for dropdown links
                <div className="dropdown-menu">
                  {components.map((component) => (
                    // link to each component's documentation page
                    <Link
                      key={component.name}
                      to={component.path}
                      className={`dropdown-link ${
                        location.pathname === component.path ? "active" : ""
                      }`}
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      {/* content for each dropdown link */}
                      <div className="dropdown-link-content">
                        <span className="dropdown-link-name">
                          {component.name}
                        </span>
                        <span className="dropdown-link-desc">
                          {component.description}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
          {/* place for rendering child routes */}
          <div className="docs-content">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

// exporting Documentation component
export default Documentation;
