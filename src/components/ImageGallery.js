// importing custom css for ImageGallery
import "./ImageGallery.css";

// import { useState } from 'react'; // might need this later for modal

// creating the ImageGallery component
const ImageGallery = ({
  images = [], //created an array of image objects that can be passed to override default images
}) => {
  // an array of default image data , with image url, id , alt and title
  const defaultImages = [
    {
      id: 1, // unqiue to track the image
      src: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      alt: "Travis Scott Concert 1", // alt text
      title: "Live Performance", // text to be displayed
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      alt: "Travis Scott Concert 2",
      title: "Stage Setup",
    },
    {
      id: 3,
      src: "https://www.hdwallpapers.in/download/american_rapper_travis_scott_is_sitting_on_brown_couch_wearing_white_dress_hd_travis_scott-2560x1440.jpg",
      alt: "Travis Scott Portrait",
      title: "Travis Scott",
    },
    {
      id: 4,
      src: "https://assets.bwbx.io/images/users/iqjWHBFdfxIU/iTUPpcLSXuWk/v0/-1x-1.webp",
      alt: "Astroworld Background",
      title: "Astroworld",
    },
  ];

  // choosing which images to display using custom images (only if provided) otherwise falling back to defaults
  const imagesToUse = images.length > 0 ? images : defaultImages;

  // was planning to add click-to-enlarge functionality for a modal view
  // const [selectedImage, setSelectedImage] = useState(null);

  // showing the gallery section with all its elements
  return (
    // a main section wrapper for the gallery, which is applying the overall gallery styles
    <section className="image-gallery">
      <div className="container">
        {/* displaying the gallery title and subtitle */}
        <h2 className="gallery-title">Gallery</h2>
        <p className="gallery-subtitle">
          Experience the energy of Travis Scott's performances
        </p>
        <div className="gallery-grid">
          {/* Looped through the images */}
          {imagesToUse.map((image) => (
            // wrapped each image in a div for proper grid positioning
            <div key={image.id} className="gallery-item">
              <div className="gallery-image-container">
                <img
                  src={image.src} //  image url
                  alt={image.alt} // alternative text
                  className="gallery-image" // and applying styles for proper sizing and display
                />
                {/* created an overlay div that appears on hover to show the image title */}
                <div className="gallery-overlay">
                  {/* displaying  image title in the overlay */}
                  <h3 className="gallery-image-title">{image.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// exporting ImageGallery component
export default ImageGallery;
