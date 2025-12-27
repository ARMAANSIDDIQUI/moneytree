import React from 'react';

const Hero = () => {
  return (
    <div className="hero-section">
      <video 
        className="hero-video" 
        autoPlay 
        muted 
        loop 
        playsInline 
        preload="auto"
        poster="/assets/img/mt-bg-desktop.webp"
      >
        <source src="/assets/video/walkthrough1.mp4" type="video/mp4" />
      </video>
      <div className="overlay"></div>
      <div className="search-bar-container">
        <h2 style={{ fontSize: '34px', fontWeight: 'bold', color: '#fff', marginBottom: '12px' }}>
          Find Your <span>Dream Property</span>
        </h2>
        <p>Search properties for sale across top locations.</p>
        <form className="hero-search-form" action="#" method="GET">
          {/* Location Input */}
          <div className="form-group position-relative">
            <input 
              type="text" 
              name="search" 
              placeholder="Enter City, Location, or Project Name"
              autoComplete="off" 
            />
            {/* Suggestions List would go here */}
            <ul id="suggestions" className="list-group suggestions-box"></ul>
          </div>

          {/* Search Button */}
          <button type="submit" className="search-btn">Search</button>
        </form>
      </div>
    </div>
  );
};

export default Hero;
