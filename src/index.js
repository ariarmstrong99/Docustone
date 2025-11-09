// importing the react library which provides us core functionality for building ui
import React from "react";

// importing createRoot method from ReactDOM, which let us render content into the dom
import ReactDOM from "react-dom/client";
// importing the index.css
import "./index.css";
//  import the App component
import App from "./App";

// creating a root instance for rendering by calling the
// createRoot and select the entry point in index.html file which is
// a  div with an id "root"
const root = ReactDOM.createRoot(document.getElementById("root"));

// rendering the App component inside React.StrictMode for enabling additions checks and warings for any potential issue
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
