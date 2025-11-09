// importing the CustomButton component to show case its usage in examples
import CustomButton from "../components/CustomButton";

// importing the DocsPage.css
import "./DocsPage.css";

// creating the CustomButtonDocs
const CustomButtonDocs = () => {
  // creating a code example as a string to show how to use CustomButton
  const codeExample = `import CustomButton from './components/CustomButton';

function App() {
  return (
    <div>
      <CustomButton variant="primary" size="large">
        Primary Button
      </CustomButton>
      
      <CustomButton variant="secondary" size="medium">
        Secondary Button
      </CustomButton>
      
      <CustomButton variant="outline" size="small">
        Outline Button
      </CustomButton>
    </div>
  );
}`;

  // showing the documentation page
  return (
    // main wrapper for the documentation page applying overall styles
    <div className="docs-page">
      {/* header section with title and description */}
      <div className="docs-header">
        {/* displaying the component name as the main title */}
        <h1 className="docs-title">CustomButton</h1>
        {/* providing an overview of the component purpose */}
        <p className="docs-description">
          A highly customizable button component with multiple variants, sizes,
          and interactive effects.
        </p>
      </div>
      {/* created a section for showing interactive examples of the button */}
      <div className="docs-section">
        <h2 className="section-title">Interactive Example</h2>
        <div className="example-container">
          <div className="example-demo">
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                alignItems: "flex-start",
              }}
            >
              {/* group of large buttons with different variants */}
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <CustomButton variant="primary" size="large">
                  Primary Large
                </CustomButton>
                <CustomButton variant="secondary" size="large">
                  Secondary Large
                </CustomButton>
                <CustomButton variant="outline" size="large">
                  Outline Large
                </CustomButton>
              </div>
              {/* group of medium buttons with different variants */}
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <CustomButton variant="primary" size="medium">
                  Primary Medium
                </CustomButton>
                <CustomButton variant="secondary" size="medium">
                  Secondary Medium
                </CustomButton>
                <CustomButton variant="outline" size="medium">
                  Outline Medium
                </CustomButton>
              </div>
              {/*group of small buttons with different variants */}
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <CustomButton variant="primary" size="small">
                  Primary Small
                </CustomButton>
                <CustomButton variant="secondary" size="small">
                  Secondary Small
                </CustomButton>
                <CustomButton variant="outline" size="small">
                  Outline Small
                </CustomButton>
              </div>
              {/*group showing a dark variant and disabled state */}
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <CustomButton variant="dark" size="medium">
                  Dark Button
                </CustomButton>
                <CustomButton variant="primary" size="medium" disabled>
                  Disabled
                </CustomButton>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* section for describing the component's purpose and features */}
      <div className="docs-section">
        <h2 className="section-title">Description</h2>
        <div className="docs-content">
          <p>
            The CustomButton component provides a flexible and reusable button
            solution with multiple styling options. It supports different
            variants for various use cases, three size options, and includes
            smooth hover animations.
          </p>
          <p>
            The component features a ripple effect on click, hover animations,
            and proper disabled states. It's built with accessibility in mind
            and includes proper focus states and keyboard navigation support.
          </p>
        </div>
      </div>
      {/* section showing how to use the component with a code example */}
      <div className="docs-section">
        <h2 className="section-title">Usage</h2>
        <div className="code-block">
          <pre>
            <code>{codeExample}</code>
          </pre>
        </div>
      </div>
      {/* section listing the component's features */}
      <div className="docs-section">
        <h2 className="section-title">Features</h2>
        <ul className="features-list">
          <li>Multiple color variants</li>
          <li>Three size options</li>
          <li>Hover and click animations</li>
          <li>Ripple effect on click</li>
          <li>Disabled state support</li>
          <li>Accessible keyboard navigation</li>
          <li>Customizable styling</li>
        </ul>
      </div>
      {/* secton documenting the component's props in a table */}
      <div className="docs-section">
        <h2 className="section-title">Props</h2>
        <div className="props-table">
          <div className="props-header">
            <span>Prop</span>
            <span>Type</span>
            <span>Default</span>
            <span>Description</span>
          </div>
          {/* row for the children prop */}
          <div className="props-row">
            <span>children</span>
            <span>ReactNode</span>
            <span>-</span>
            <span>Button content/text</span>
          </div>
          {/* row for the variant prop */}
          <div className="props-row">
            <span>variant</span>
            <span>String</span>
            <span>"primary"</span>
            <span>
              Button style variant (primary, secondary, outline, dark)
            </span>
          </div>
          {/* row for the size prop */}
          <div className="props-row">
            <span>size</span>
            <span>String</span>
            <span>"medium"</span>
            <span>Button size (small, medium, large)</span>
          </div>
          {/* row for the onClick prop */}
          <div className="props-row">
            <span>onClick</span>
            <span>Function</span>
            <span>-</span>
            <span>Click event handler</span>
          </div>
          {/* row for the disabled prop */}
          <div className="props-row">
            <span>disabled</span>
            <span>Boolean</span>
            <span>false</span>
            <span>Whether the button is disabled</span>
          </div>
          {/* row for the className prop */}
          <div className="props-row">
            <span>className</span>
            <span>String</span>
            <span>""</span>
            <span>Additional CSS classes</span>
          </div>
          {/* row for the type prop */}
          <div className="props-row">
            <span>type</span>
            <span>String</span>
            <span>"button"</span>
            <span>HTML button type</span>
          </div>
        </div>
      </div>
      {/* added a section explaining the available button variants */}
      <div className="docs-section">
        <h2 className="section-title">Variants</h2>
        <div className="docs-content">
          <ul className="features-list">
            <li>
              <strong>primary:</strong> Gradient background with accent color
            </li>
            <li>
              <strong>secondary:</strong> Transparent background with accent
              border
            </li>
            <li>
              <strong>outline:</strong> Transparent background with light border
            </li>
            <li>
              <strong>dark:</strong> Dark background with secondary color
            </li>
          </ul>
        </div>
      </div>
      {/* also a section explaining the available button sizes */}
      <div className="docs-section">
        <h2 className="section-title">Sizes</h2>
        <div className="docs-content">
          <ul className="features-list">
            <li>
              <strong>small:</strong> Compact button for tight spaces
            </li>
            <li>
              <strong>medium:</strong> Standard button size
            </li>
            <li>
              <strong>large:</strong> Prominent button for primary actions
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// exporting CustomButtonDocs component
export default CustomButtonDocs;
