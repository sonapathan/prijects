// src/Components/Home.jsx
import React from 'react';
import pic1 from '../assest/pic1.jpg'; // Make sure the path is correct

const Home = () => {
  return (
    <div className="home-wrapper">
      <div className="home-container">
        {/* Left - Image */}
        <div className="home-image">
          <img src={pic1} alt="Grocery App" />
        </div>

        {/* Right - Content */}
        <div className="home-content">
          <h1 className="home-title">Welcome to Grocery Manager</h1>
          <p className="home-description">
            Easily manage grocery items by adding, editing, sorting, and searching your product list with a user-friendly design.
          </p>
          <div className="home-buttons">
            <button className="home-btn primary">Get Started</button>
            <button className="home-btn secondary">View Products</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
