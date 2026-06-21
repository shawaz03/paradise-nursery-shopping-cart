import React, { useState } from 'react';
import './App.css';
import ProductList from './ProductList';
import AboutUs from './AboutUs';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleStartClick = () => {
    setShowProductList(true);
  };

  return (
    <div className="app-container">
      {!showProductList ? (
        <div className="landing-page">
          <div className="landing-content">
            <div className="landing-left">
              <div className="landing-title-container">
                <h1 className="landing-title">
                  Paradise <span>Nursery</span>
                </h1>
                <div className="landing-divider"></div>
                <p className="landing-subtitle">
                  Where Greenery Meets Serenity. We offer a curated collection of houseplants designed to elevate your space, purify your air, and calm your mind.
                </p>
              </div>
            </div>
            
            <div className="landing-right">
              <AboutUs />
              <button className="get-started-btn" onClick={handleStartClick}>
                Get Started
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="product-list-container">
          <ProductList onHomeClick={() => setShowProductList(false)} />
        </div>
      )}
    </div>
  );
}

export default App;
