import React from 'react';
import './AboutUs.css';

function AboutUs() {
  return (
    <div className="about-us-container">
      {/* <h1 className="about-us-title">About Us</h1> */}
      <p className="about-us-description">Welcome to Paradise Nursery, where green dreams come alive!</p>
      <p className="about-us-content">
        At Paradise Nursery, our mission is to bring nature closer to your home and office. We believe that plants 
        not only beautify our living spaces but also enhance our well-being, purify the air we breathe, and bring a 
        sense of serenity and calmness to our fast-paced lives. 
      </p>
      <p className="about-us-content">
        Our team of passionate horticulturists carefully curates and nurtures each plant to ensure they arrive in 
        perfect health, ready to thrive in your space. From air-purifying powerhouses to aromatic herbs and low-maintenance 
        succulents, we offer a diverse selection tailored to every plant lover's needs.
      </p>
      <p className="about-us-content">
        Whether you are a seasoned gardener looking to expand your indoor jungle or a beginner seeking your very first 
        easy-to-care-for green companion, Paradise Nursery is here to guide and inspire you every step of the way. 
        Thank you for choosing us to be a part of your green journey!
      </p>
    </div>
  );
}

export default AboutUs;
