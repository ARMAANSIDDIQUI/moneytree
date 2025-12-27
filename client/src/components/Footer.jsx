import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const [showStickyFooter, setShowStickyFooter] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 1160) {
        setShowStickyFooter(true);
      } else {
        setShowStickyFooter(false);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial check

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const openForm = () => {
    setShowModal(!showModal);
    console.log("Toggle Modal");
  };

  return (
    <>
      <footer>
        <div className="first-footer-section">
          <div>
            <img src="/assets/img/christmas-logo.png" alt="moneytree-logo" />
            <address>
              Floor No-2, Tower B, <br />
              Tapasya Corp Heights, <br />
              Sector 126, Noida, <br />
              Uttar Pradesh - 201303
            </address>
            <div className="footer-icons">
              <a href="https://www.facebook.com/moneytreerealty/" className="footer-icon" target="_blank" rel="noreferrer">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://x.com/MoneytreeRSPL" className="footer-icon" target="_blank" rel="noreferrer">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="https://www.instagram.com/moneytreerealtyofficial/" className="footer-icon" target="_blank" rel="noreferrer">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://www.youtube.com/@Moneytreerealtyofficial" className="footer-icon" target="_blank" rel="noreferrer">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>

          <div>
            <ul className="footer-nav-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/real-estate-consultant">Our Services</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/about-us">About Us</Link></li>
              <li><Link to="/blog">Latest News</Link></li>
              <li><Link to="/sitemap">Sitemap</Link></li>
              <li><Link to="/terms-and-conditions">Terms & Conditions</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/career">Careers</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/csr-policy">CSR Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="second-footer-section">
          <div>
            <p>© 2025, All rights reserved. Moneytree Realty Services Limited</p>
            <p>RERA Numbers:</p>
            <p>UP : UPRERAAGT25048</p>
            <p>Haryana : RC/HARERA/GGM/2569/2164/2024/282</p>
            <p>Maharashtra : A041172401062</p>
          </div>
          <div>
            <a className="golden-link" href="tel:+91-9732300007">
              <i className="bi bi-telephone"></i>
              +91-9732 300 007
            </a>

            <a className="golden-link" href="mailto:customercare@moneytreerealty.com">
              <i className="bi bi-envelope"></i>
              customercare@moneytreerealty.com
            </a>
          </div>
        </div>
      </footer>

      {showStickyFooter && (
        <div className="sticky-footer" style={{ display: 'grid' }}>
          <a className="button-call track-button" data-button-id="button4" data-button-name="Mobile Call us cta" href="tel:+919732300007">
            <i className="bi bi-telephone-outbound-fill"></i> Call Us
          </a>
          <button className="button-enquiry toggleFormBtn" id="toggleFormBtnMobile" onClick={openForm}>
            <i className="bi bi-envelope-paper-fill"></i> Enquiry
          </button>
          <a className="button-whatsapp track-button" data-button-id="button5" data-button-name="mobile whats app cta" href="https://wa.me/+919732300007?text=Hi" target="_blank" rel="noreferrer">
            <i className="bi bi-whatsapp"></i> WhatsApp
          </a>
        </div>
      )}

      {/* Placeholder for the modal */}
      {showModal && (
        <div className="modal-container" style={{ display: 'block', position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'white', padding: '20px', zIndex: 3000, boxShadow: '0 0 10px rgba(0,0,0,0.5)' }}>
            <h2>Enquiry Form</h2>
            <p>This is where the contact form will go.</p>
            <button onClick={() => setShowModal(false)}>Close</button>
        </div>
      )}
    </>
  );
};

export default Footer;
