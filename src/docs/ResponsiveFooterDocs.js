// importing the ResponsiveFooter component to showcase in the demo section
import ResponsiveFooter from "../components/ResponsiveFooter";

// importing DocsPage.css for styling
import "./DocsPage.css";

// creating the ResponsiveFooterDocs component
const ResponsiveFooterDocs = () => {
  // defining a code example as a string to show how to use ResponsiveFooter
  const codeExample = `import ResponsiveFooter from './components/ResponsiveFooter';

function App() {
  return (
    <div className="App">
      {/* Your app content */}
      <ResponsiveFooter />
    </div>
  );
}`;

  // showing the documentation page
  return (
    // created a main wrapper for the documentation page applying overall styles
    <div className="docs-page">
      {/*  header section with title and description */}
      <div className="docs-header">
        <h1 className="docs-title">ResponsiveFooter</h1>

        <p className="docs-description">
          A comprehensive footer component with links, social icons, and
          responsive design that adapts to all screen sizes.
        </p>
      </div>
      {/*  added a section for showing an interactive example of the footer */}
      <div className="docs-section">
        <h2 className="section-title">Interactive Example</h2>
        {/* container for the demo */}
        <div className="example-container">
          {/* rendering the ResponsiveFooter component */}
          <div className="example-demo">
            <ResponsiveFooter />
          </div>
        </div>
      </div>
      {/* added section describing the component's purpose and features */}
      <div className="docs-section">
        <h2 className="section-title">Description</h2>

        <div className="docs-content">
          <p>
            The ResponsiveFooter component provides a complete footer solution
            with organized sections for different types of links. It includes
            social media icons, component documentation links, resource links,
            and support information.
          </p>
          <p>
            The footer automatically adapts its layout based on screen size,
            displaying multiple columns on desktop and stacking vertically on
            mobile devices. It includes proper spacing, typography, and hover
            effects for an engaging user experience.
          </p>
        </div>
      </div>
      {/* created a section showing how to use the component with a code example */}
      <div className="docs-section">
        <h2 className="section-title">Usage</h2>

        <div className="code-block">
          <pre>
            <code>{codeExample}</code>
          </pre>
        </div>
      </div>
      {/*  then added a section listing the component's features */}
      <div className="docs-section">
        <h2 className="section-title">Features</h2>
        {/* created an unordered list of key features */}
        <ul className="features-list">
          <li>Responsive grid layout</li>
          <li>Social media icons</li>
          <li>Organized link sections</li>
          <li>Copyright information</li>
          <li>Legal links</li>
          <li>Hover effects and transitions</li>
          <li>Mobile-optimized design</li>
        </ul>
      </div>
      {/*  now added a section documenting the component's props in a table */}
      <div className="docs-section">
        <h2 className="section-title">Props</h2>
        {/* creating a table for displaying prop details */}
        <div className="props-table">
          <div className="props-header">
            <span>Prop</span>
            <span>Type</span>
            <span>Default</span>
            <span>Description</span>
          </div>

          <div className="props-row">
            <span>No props required</span>
            <span>-</span>
            <span>-</span>
            <span>This component doesn't accept any props</span>
          </div>
        </div>
      </div>
      {/* created a section showing the structure of the footer sections */}
      <div className="docs-section">
        <h2 className="section-title">Footer Sections</h2>

        <div className="docs-content">
          <ul className="features-list">
            <li>
              <strong>Brand Section:</strong> Logo, description, and social
              media links
            </li>
            <li>
              <strong>Components:</strong> Links to all component documentation
              pages
            </li>
            <li>
              <strong>Resources:</strong> Documentation, getting started,
              examples, and GitHub links
            </li>
            <li>
              <strong>Support:</strong> Help center, community, contact, and
              issues links
            </li>
            <li>
              <strong>Footer Bottom:</strong> Copyright information and legal
              links
            </li>
          </ul>
        </div>
      </div>
      {/* a section that explains the responsive behavior */}
      <div className="docs-section">
        <h2 className="section-title">Responsive Behavior</h2>

        <div className="docs-content">
          <ul className="features-list">
            <li>
              <strong>Desktop (1025px+):</strong> 4-column grid layout
            </li>
            <li>
              <strong>Tablet (769px-1024px):</strong> 2-column grid layout
            </li>
            <li>
              <strong>Mobile (768px and below):</strong> Single column stack
            </li>
          </ul>
        </div>
      </div>
      {/* added a section for social icons */}
      <div className="docs-section">
        <h2 className="section-title">Social Icons</h2>

        <div className="docs-content">
          <p>
            The footer includes social media icons for GitHub, Twitter, and
            LinkedIn. Each icon is properly sized and includes hover effects
            with color transitions.
          </p>
        </div>
      </div>
    </div>
  );
};

// exporting ResponsiveFooterDocs component
export default ResponsiveFooterDocs;
