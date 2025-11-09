// importing the BrowserRouter (renamed as Router) , Routes, and Route from the react-router-dom
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import ResponsiveNavbar from "./components/ResponsiveNavbar";
import ResponsiveFooter from "./components/ResponsiveFooter";
import Home from "./pages/Home";
import Documentation from "./pages/Documentation";

// importing out specific documentation pages for individual components, each of the components
// explains how a particular  UI element works

import ResponsiveNavbarDocs from "./docs/ResponsiveNavbarDocs"; // ResponsiveNavbar's documentation
import HeroSectionDocs from "./docs/HeroSectionDocs"; // HeroSection's documentation
import TicketCardsDocs from "./docs/TicketCardsDocs"; // TicketCard's documentation
import ImageGalleryDocs from "./docs/ImageGalleryDocs"; // ImageGallery's documentation
import CustomButtonDocs from "./docs/CustomButtonDocs"; // CustomButton's documentation
import ResponsiveFooterDocs from "./docs/ResponsiveFooterDocs"; // ResponsiveFooter's documentation

// importing the MainDocs which acts as default page for the documentation "/docs" route
import MainDocs from "./pages/MainDocs";

// creating the main App function component, which is the root component of our application
function App() {
  // returning the jsx wrapped in Router, enabling routing so users can navigate between different pages
  return (
    <Router>
      {/* created a div with the class name 'App' which is the main container and 
      is organizing the layout of our app */}

      <div className="App">
        {/* rendering the responsive navbar */}
        <ResponsiveNavbar />
        {/* setting up the main content area with css to make sure it takes up available space between the navbar
        and footer  */}
        <main style={{ flex: 1, width: "100%" }}>
          {/* creating routes for all the possible path and their related components */}

          <Routes>
            {/* showing the Home component when the user visits the "/" route , which is our main landing page */}
            <Route path="/" element={<Home />} />

            {/* creating a parent route for "/docs" that renders the documentation compenet, that provides
            a layput for all docs related pages */}

            <Route path="/docs" element={<Documentation />}>
              {/* creating a default child route for the "/docs" , 
              it renders MainDocs as the entry point for documentaion */}
              <Route index element={<MainDocs />} />
              {/* creating a child route for navbar docs which renders on "/docs/responsivenavbar" route */}
              <Route
                path="responsivenavbar"
                element={<ResponsiveNavbarDocs />}
              />
              {/* creating a child route for hero section which renders on "/docs/herosection" route ,
               explaining the functionality */}
              <Route path="herosection" element={<HeroSectionDocs />} />
              {/* creating a child route for ticketcards which renders on 
              "/docs/ticketcards" route , explaining the functionality */}
              <Route path="ticketcards" element={<TicketCardsDocs />} />
              {/* creating a child route for image gallery docs at
              /docs/imagegallery, which is explains the gallery component */}
              <Route path="imagegallery" element={<ImageGalleryDocs />} />
              {/*  creating a child route for custom button docs at
              /docs/custombutton, which is describing button customization */}
              <Route path="custombutton" element={<CustomButtonDocs />} />
              {/* another child route for footer docs, rendering on "/docs/responsivefooter" which explains
              its functionality */}

              <Route
                path="responsivefooter"
                element={<ResponsiveFooterDocs />}
              />
            </Route>
          </Routes>
        </main>

        {/* rendering ResponsiveFooter , a responsive footer at the bottom of every page */}

        <ResponsiveFooter />
      </div>
    </Router>
  );
}

// Exporting the App component as the default export, making it ready to be imported and used in index.js
export default App;
