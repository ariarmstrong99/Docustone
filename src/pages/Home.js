// importing Link from react-router-dom for navigation
import { Link } from "react-router-dom";

// importing HeroSection component for the hero carousel
import HeroSection from "../components/HeroSection";

// importing CustomButton component for styled buttons
import CustomButton from "../components/CustomButton";

// importing Home.css for styling
import "./Home.css";

// creating the Home component
const Home = () => {
  // showing the home page content
  return (
    // created a main wrapper for the home page
    <div className="home">
      {/* showing the HeroSection component for the top carousel */}
      <HeroSection />
      <section className="welcome-section">
        {/* div to center and organize content */}
        <div className="container">
          {/* div for welcome text and buttons */}
          <div className="welcome-content">
            <h1 className="welcome-title">Welcome to TravisComponentLib</h1>
            <p className="welcome-description">
              A modern React component library inspired by Travis Scott's
              aesthetic. Build stunning web experiences with our collection of
              responsive, customizable components designed for the next
              generation of web applications.
            </p>
            {/* created container for call-to-action buttons */}
            <div className="welcome-actions">
              <Link to="/docs">
                <CustomButton variant="primary" size="large">
                  Get Started
                </CustomButton>
              </Link>

              <CustomButton variant="outline" size="large">
                View Examples
              </CustomButton>
            </div>
          </div>
        </div>
      </section>
      {/* created a features section highlighting the library's benefits */}
      <section className="features-section">
        <div className="container">
          <h2 className="features-title">Why Choose TravisComponentLib?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3 className="feature-title">Modern Design</h3>
              <p className="feature-description">
                Beautiful components with a contemporary aesthetic inspired by
                Travis Scott's visual style.
              </p>
            </div>
            {/* a feature card for responsiveness */}
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3 className="feature-title">Fully Responsive</h3>
              <p className="feature-description">
                All components are mobile-first and adapt seamlessly across all
                device sizes.
              </p>
            </div>
            {/* a feature card for performance */}
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">High Performance</h3>
              <p className="feature-description">
                Optimized for speed and efficiency with minimal bundle size
                impact.
              </p>
            </div>
            {/*  another feature card for ease of use */}
            <div className="feature-card">
              <div className="feature-icon">🔧</div>
              <h3 className="feature-title">Easy to Use</h3>
              <p className="feature-description">
                Simple API with comprehensive documentation and TypeScript
                support.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// exporting Home component
export default Home;
