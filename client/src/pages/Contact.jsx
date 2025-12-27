import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="contact-page" style={{ padding: '120px 0 60px', backgroundColor: '#f5f5f5' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: '3rem', color: '#005b52', marginBottom: '20px' }}>Contact Us</h1>
          <p style={{ fontSize: '1.2rem', color: '#666' }}>We'd love to hear from you. Get in touch with our team.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', backgroundColor: 'white', padding: '40px', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
          
          {/* Contact Info */}
          <div>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '30px', color: '#232323' }}>Get In Touch</h3>
            
            <div style={{ marginBottom: '30px', display: 'flex', gap: '15px' }}>
              <div style={{ width: '50px', height: '50px', background: '#e0f7fa', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00695c' }}>
                <i className="bi bi-geo-alt-fill" style={{ fontSize: '1.5rem' }}></i>
              </div>
              <div>
                <h5 style={{ marginBottom: '5px' }}>Address</h5>
                <p style={{ color: '#666', lineHeight: '1.6' }}>
                  Floor No-2, Tower B, Tapasya Corp Heights,<br />
                  Sector 126, Noida, Uttar Pradesh - 201303
                </p>
              </div>
            </div>

            <div style={{ marginBottom: '30px', display: 'flex', gap: '15px' }}>
              <div style={{ width: '50px', height: '50px', background: '#e0f7fa', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00695c' }}>
                <i className="bi bi-telephone-fill" style={{ fontSize: '1.5rem' }}></i>
              </div>
              <div>
                <h5 style={{ marginBottom: '5px' }}>Phone</h5>
                <p style={{ color: '#666' }}>
                  <a href="tel:+919732300007" style={{ color: 'inherit', textDecoration: 'none' }}>+91-9732 300 007</a>
                </p>
              </div>
            </div>

            <div style={{ marginBottom: '30px', display: 'flex', gap: '15px' }}>
              <div style={{ width: '50px', height: '50px', background: '#e0f7fa', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00695c' }}>
                <i className="bi bi-envelope-fill" style={{ fontSize: '1.5rem' }}></i>
              </div>
              <div>
                <h5 style={{ marginBottom: '5px' }}>Email</h5>
                <p style={{ color: '#666' }}>
                  <a href="mailto:customercare@moneytreerealty.com" style={{ color: 'inherit', textDecoration: 'none' }}>customercare@moneytreerealty.com</a>
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '30px', color: '#232323' }}>Send a Message</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Name</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', outline: 'none' }}
                  placeholder="Your Name"
                />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Email</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', outline: 'none' }}
                  placeholder="Your Email"
                />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Phone</label>
                <input 
                  type="tel" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleChange} 
                  required 
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', outline: 'none' }}
                  placeholder="Your Phone Number"
                />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Message</label>
                <textarea 
                  name="message" 
                  value={formData.message} 
                  onChange={handleChange} 
                  required 
                  rows="4" 
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', outline: 'none', resize: 'vertical' }}
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button 
                type="submit" 
                style={{ 
                  backgroundColor: '#005b52', 
                  color: 'white', 
                  padding: '12px 30px', 
                  border: 'none', 
                  borderRadius: '8px', 
                  fontSize: '1rem', 
                  fontWeight: 'bold', 
                  cursor: 'pointer',
                  transition: 'background 0.3s'
                }}
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;