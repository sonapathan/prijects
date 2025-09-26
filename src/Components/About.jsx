import React from 'react';

const About = () => {
  return (
    <div className="about-wrapper">
      {/* Top Section */}
      <div className="about-top">
        {/* Left - Image */}
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80"
            alt="Grocery Shop"
          />
        </div>

        {/* Right - Content */}
        <div className="about-content">
          <h1 className="about-title">Welcome to Our Grocery Manager</h1>
          <p className="about-description">
            Grocery shopping refers to the act of buying food and household supplies from a grocery store or supermarket. Simplify your grocery management with our intuitive and user-friendly app.
          </p>
          <ul className="about-features">
            <li>🛒 Add & Edit Items Instantly</li>
            <li>📊 Smart Search & Sorting</li>
            <li>✨ Clean & Modern Interface</li>
          </ul>
          <button className="about-button">Get Started</button>
        </div>
      </div>

      {/* Bottom Section - Categories */}
      <div className="about-bottom">
        <h2 className="section-title">Our Grocery Categories</h2>
        <div className="category-boxes">
          <div className="category-box">🥬 Fresh Vegetables</div>
          <div className="category-box">🍎 Fruits</div>
          <div className="category-box">🥩 Meat</div>
          <div className="category-box">🐟 Fish</div>
          <div className="category-box">🥤 Drinks</div>
        </div>
      </div>
    </div>
  );
};

export default About;
