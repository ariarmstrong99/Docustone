// importing the css file for styling the button
import "./CustomButton.css";

// creating the CustomButton component

const CustomButton = ({
  // destructuring props
  children, // respresenting the content inside of button (text / icon)
  variant = "primary", // assigning a defailt value for variant , if not provided
  size = "medium", // default size of button, if not specified
  onClick, // function for handling clicks
  disabled = false, // keeping the button disabled by default
  className = "", // this allows additional custom css classes to be passed for extra styling
  type = "button", // setting button's default type as button
}) => {
  // creating an array of CSS class names for the button
  const buttonClasses = [
    "custom-button", // base button styles
    `custom-button--${variant}`, // variant-specific styles
    `custom-button--${size}`, // size-specific styles
    className, // including any additional custom classes passed as props
  ]
    .filter(Boolean)
    .join(" "); // filtering out falsy values and joining classes into a single string

  // returning the JSX for the button element
  return (
    // rendering a button with dynamic attributes and content
    <button
      type={type} // setting buttons's type
      className={buttonClasses} //  applying the combined css classes
      onClick={onClick} // attaching the click handler passed through props
      disabled={disabled} // enabling or disabling button based on the disabled prop
    >
      {children}
      {/* rendering the content (text/icons) passed between the button tags */}
    </button>
  );
};

// exporting  CustomButton as the default export
export default CustomButton;
