// importing useState and useEffect from react
import React, { useState, useEffect } from "react";

// importing custom css for HeroSection
import "./HeroSection.css";

// creating  HeroSection component
const HeroSection = ({
  slides = [], // prop for optional array of slides to override default
  tourName = "Utopia Tour", // prop for customizable tour name for the main display
  buttonText = "Buy Tickets", // props for text for the call-to-action button
}) => {
  // setting up state to track which slide is currently showing
  const [currentSlide, setCurrentSlide] = useState(0);

  // default slides with images and text ( used if no custom slides are passed )
  const defaultSlides = [
    {
      id: 1, // unique ID to track the slide
      image:
        "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Travis Scott Live", // slide headline
      subtitle: "Experience the energy", // slide subtext
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Utopia Tour",
      subtitle: "Coming to a city near you",
    },
    {
      id: 3,
      image:
        "https://assets.bwbx.io/images/users/iqjWHBFdfxIU/iTUPpcLSXuWk/v0/-1x-1.webp",
      title: "Astroworld",
      subtitle: "The journey continues",
    },
  ];

  // using custom slides if provided otherwise falling back to default slides
  const slidesToUse = slides.length > 0 ? slides : defaultSlides;

  // setting auto rotation of slides every 5 seconds for dynamic feel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slidesToUse.length); // cycling to the next slide
    }, 5000);
    // cleaning up the timer when component unmounts to avoid memory leaks
    return () => clearInterval(timer);
  }, [slidesToUse.length]);

  // function to move to the next slide, wrapping around to the start if at the end
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slidesToUse.length);
  };

  // creating a function to go to the previous slide, wrapping to the last slide if it is at the start
  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slidesToUse.length) % slidesToUse.length
    );
  };

  // creating function to jump directly to a specific slide when a dot is clicked
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // showing the hero section with all its components
  return (
    // main section wrapper for the hero slider
    <section className="hero-section">
      {/* created an container for the slides */}
      <div className="hero-slider">
        {/* looping through slide to show one at a time */}
        {slidesToUse.map((slide, index) => (
          <div
            key={slide.id} // unique key to track slide
            // adding 'active' class to the current slide for visibility
            className={`hero-slide ${index === currentSlide ? "active" : ""}`}
            // setting the slide’s background image from the slide data
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            {/*  adding an overlay to keep text readable over the background */}
            <div className="hero-overlay">
              {/* content area for text and button */}
              <div className="hero-content">
                <h1 className="hero-title">{slide.title}</h1>
                <p className="hero-subtitle">{slide.subtitle}</p> /
                <h2 className="tour-name">{tourName}</h2>
                <button className="hero-button">{buttonText}</button>
                button
              </div>
            </div>
          </div>
        ))}
        {/* previous slide button */}
        <button className="hero-nav hero-nav-prev" onClick={prevSlide}>
          &#8249;
        </button>
        {/* next slide button */}
        <button className="hero-nav hero-nav-next" onClick={nextSlide}>
          &#8250;
        </button>
        {/* navigation dots */}
        <div className="hero-dots">
          {slidesToUse.map((_, index) => (
            <button
              key={index} // unique key for each dot
              // high lighting the active dot
              className={`hero-dot ${index === currentSlide ? "active" : ""}`}
              onClick={() => goToSlide(index)} // clicking this jumps to the slide
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// exporting HeroSection
export default HeroSection;
