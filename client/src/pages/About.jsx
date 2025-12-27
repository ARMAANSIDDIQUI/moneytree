import React from 'react';

const About = () => {
  return (
    <div className="about-page" style={{ padding: '120px 0 60px' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        
        {/* Header Section */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: '3rem', color: '#005b52', marginBottom: '20px' }}>About MoneyTree Realty</h1>
          <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '800px', margin: '0 auto' }}>
            Your trusted partner in navigating the real estate landscape of India.
          </p>
        </div>

        {/* Founder Section */}
        <div className="founder-section" style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center', marginBottom: '80px' }}>
          <div style={{ flex: '1 1 400px' }}>
            <img 
              src="/assets/img/sachinsir.jpg" 
              alt="Sachin Arora" 
              style={{ width: '100%', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} 
            />
          </div>
          <div style={{ flex: '1 1 500px' }}>
            <h2 style={{ fontSize: '2.2rem', color: '#232323', marginBottom: '15px' }}>Sachin Arora</h2>
            <h4 style={{ color: '#005b52', marginBottom: '20px' }}>Founder & CEO</h4>
            <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '20px' }}>
              MoneyTree Realty Services Limited (RERA Reg.), are a group of the most proficient real estate service provider professionals. 
              Foundation led by none other than great mindset coach, career mentor, and renowned real estate tycoon Sachin Arora.
            </p>
            <p style={{ lineHeight: '1.8', color: '#555' }}>
              With a vision to transform the real estate buying experience, Mr. Arora has established MoneyTree Realty as a beacon of trust and transparency in the industry.
            </p>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="mission-vision" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginBottom: '80px' }}>
          <div style={{ padding: '40px', backgroundColor: '#f9f9f9', borderRadius: '12px', borderLeft: '5px solid #005b52' }}>
            <h3 style={{ fontSize: '1.8rem', color: '#232323', marginBottom: '15px' }}>Our Mission</h3>
            <p style={{ lineHeight: '1.6', color: '#555' }}>
              To provide unparalleled real estate services by prioritizing client needs, ensuring transparency in every deal, and fostering long-term relationships built on trust.
            </p>
          </div>
          <div style={{ padding: '40px', backgroundColor: '#f9f9f9', borderRadius: '12px', borderLeft: '5px solid #e5b566' }}>
            <h3 style={{ fontSize: '1.8rem', color: '#232323', marginBottom: '15px' }}>Our Vision</h3>
            <p style={{ lineHeight: '1.6', color: '#555' }}>
              To be the leading real estate consultancy in India, recognized for our ethical practices, innovative solutions, and commitment to excellence.
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', color: '#232323', marginBottom: '40px' }}>Why Choose Us?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
            {[
              { title: "Expert Guidance", desc: "Professional advice from industry veterans." },
              { title: "Transparency", desc: "Clear and honest dealings at every step." },
              { title: "Wide Portfolio", desc: "Extensive range of residential and commercial properties." },
              { title: "Customer Centric", desc: "Your satisfaction is our top priority." }
            ].map((item, index) => (
              <div key={index} style={{ padding: '30px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)', borderRadius: '10px', backgroundColor: 'white' }}>
                <h4 style={{ color: '#005b52', marginBottom: '10px' }}>{item.title}</h4>
                <p style={{ color: '#666' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;