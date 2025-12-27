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
    // In a real implementation, you might want to lift this state up or use a context
    // to control a global modal.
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
                <svg width="24" height="24" viewBox="0 0 9 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2.84176 8.46873C2.78731 8.46873 1.6451 8.46911 1.11829 8.46855C0.847088 8.46836 0.750328 8.36298 0.750328 8.06786C0.749982 7.3098 0.749808 6.55174 0.750328 5.79367C0.750502 5.5023 0.852811 5.39111 1.12055 5.39092C1.64735 5.39055 2.78333 5.39074 2.84176 5.39074C2.84176 5.3388 2.84159 4.24436 2.84176 3.74036C2.84211 2.99524 2.96505 2.28199 3.31516 1.62893C3.67359 0.96049 4.19519 0.502615 4.86366 0.237865C5.2918 0.0681781 5.73624 0.000490696 6.19056 0.000115696C6.75898 -0.000259303 7.3274 0.000303191 7.89599 0.00142819C8.14032 0.00180319 8.2487 0.118616 8.24922 0.384678C8.25026 1.09774 8.25026 1.8108 8.24922 2.52368C8.24887 2.79255 8.145 2.90055 7.89513 2.90355C7.42919 2.90899 6.9629 2.90561 6.49748 2.92586C6.02738 2.92586 5.78011 3.17411 5.78011 3.70024C5.76884 4.25674 5.77543 4.8138 5.77543 5.39055C5.81947 5.39055 7.15729 5.39036 7.78259 5.39055C8.06662 5.39055 8.16373 5.49611 8.16373 5.80492C8.16373 6.55886 8.16356 7.31298 8.16304 8.06692C8.16286 8.37123 8.07165 8.46836 7.78588 8.46855C7.16058 8.46892 5.82797 8.46873 5.7697 8.46873V14.5709C5.7697 14.8962 5.67502 14.9999 5.37816 14.9999C4.65436 14.9999 3.9304 15.0001 3.20661 14.9999C2.94425 14.9999 2.84194 14.8897 2.84194 14.606C2.84176 12.6187 2.84176 8.53848 2.84176 8.46873Z" fill="inherit" />
                </svg>
              </a>
              <a href="https://x.com/MoneytreeRSPL" className="footer-icon" target="_blank" rel="noreferrer">
                <svg width="24" height="24" viewBox="0 0 15 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 1.42545C14.4484 1.65977 13.8481 1.82841 13.2298 1.89409C13.8717 1.51853 14.3525 0.925213 14.5818 0.225451C13.9794 0.578331 13.3195 0.825776 12.6313 0.956811C12.3437 0.654018 11.9958 0.4128 11.6094 0.248186C11.2229 0.0835725 10.8062 -0.000908491 10.3852 7.36757e-06C8.68165 7.36757e-06 7.31162 1.35977 7.31162 3.02841C7.31162 3.26273 7.34046 3.49705 7.38733 3.72249C4.83656 3.59113 2.56159 2.39113 1.04915 0.553853C0.77357 1.01737 0.629156 1.54514 0.630934 2.08225C0.630934 3.13314 1.17354 4.05977 2.00096 4.60474C1.51335 4.58583 1.03715 4.45385 0.611104 4.21953V4.25681C0.611104 5.72841 1.66747 6.94793 3.07535 7.22841C2.81101 7.29602 2.53907 7.33061 2.26595 7.33136C2.06586 7.33136 1.87658 7.31184 1.68549 7.28521C2.07487 8.48521 3.20875 9.35681 4.55895 9.38521C3.50258 10.2 2.17943 10.6793 0.742699 10.6793C0.484918 10.6793 0.246966 10.6704 0 10.642C1.36282 11.503 2.97981 12 4.72119 12C10.3744 12 13.4677 7.38817 13.4677 3.38521C13.4677 3.25385 13.4677 3.12249 13.4587 2.99113C14.0572 2.55977 14.5818 2.02545 15 1.42545Z" fill="inherit" />
                </svg>
              </a>
              <a href="https://www.instagram.com/moneytreerealtyofficial/" className="footer-icon" target="_blank" rel="noreferrer">
                <svg width="24" height="24" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M4.40795 0.045C5.20773 0.00818181 5.46273 0 7.5 0C9.53727 0 9.79227 0.00886363 10.5914 0.045C11.3905 0.0811364 11.9359 0.208636 12.4132 0.393409C12.913 0.582273 13.3664 0.8775 13.7414 1.25932C14.1232 1.63364 14.4177 2.08636 14.6059 2.58682C14.7914 3.06409 14.9182 3.60955 14.955 4.40727C14.9918 5.20841 15 5.46341 15 7.5C15 9.53727 14.9911 9.79227 14.955 10.592C14.9189 11.3898 14.7914 11.9352 14.6059 12.4125C14.4177 12.913 14.1227 13.3665 13.7414 13.7414C13.3664 14.1232 12.913 14.4177 12.4132 14.6059C11.9359 14.7914 11.3905 14.9182 10.5927 14.955C9.79227 14.9918 9.53727 15 7.5 15C5.46273 15 5.20773 14.9911 4.40795 14.955C3.61023 14.9189 3.06477 14.7914 2.5875 14.6059C2.08699 14.4177 1.63351 14.1227 1.25864 13.7414C0.877077 13.3668 0.581805 12.9136 0.393409 12.4132C0.208636 11.9359 0.0818182 11.3905 0.045 10.5927C0.00818181 9.79159 0 9.53659 0 7.5C0 5.46273 0.00886363 5.20773 0.045 4.40864C0.0811364 3.60955 0.208636 3.06409 0.393409 2.58682C0.582084 2.08642 0.877581 1.63317 1.25932 1.25864C1.63366 0.87716 2.08669 0.581893 2.58682 0.393409C3.06409 0.208636 3.61023 0.0818182 4.40795 0.045ZM10.5307 1.395C9.73977 1.35886 9.5025 1.35136 7.5 1.35136C5.4975 1.35136 5.26023 1.35886 4.46932 1.395C3.73773 1.42841 3.34091 1.55045 3.07636 1.65341C2.72659 1.78977 2.47636 1.95136 2.21386 2.21386C1.96503 2.45594 1.77353 2.75065 1.65341 3.07636C1.55045 3.34091 1.42841 3.73773 1.395 4.46932C1.35886 5.26023 1.35136 5.4975 1.35136 7.5C1.35136 9.5025 1.35886 9.73977 1.395 10.5307C1.42841 11.2623 1.55045 11.6591 1.65341 11.9236C1.77341 12.2489 1.965 12.5441 2.21386 12.7861C2.45591 13.035 2.75114 13.2266 3.07636 13.3466C3.34091 13.4495 3.73773 13.5716 4.46932 13.605C5.26023 13.6411 5.49682 13.6486 7.5 13.6486C9.50318 13.6486 9.73977 13.6411 10.5307 13.605C11.2623 13.5716 11.6591 13.4495 11.9236 13.3466C12.2734 13.2102 12.5236 13.0486 12.7861 12.7861C13.035 12.5441 13.2266 12.2489 13.3466 11.9236C13.4495 11.6591 13.5716... [truncated]
                </svg>
              </a>
              <a href="https://www.youtube.com/@Moneytreerealtyofficial" className="footer-icon" target="_blank" rel="noreferrer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube-icon lucide-youtube">
                    <defs>
                        <filter id="invert">
                            <feComponentTransfer>
                                <feFuncR type="table" tableValues="1 0" />
                                <feFuncG type="table" tableValues="1 0" />
                                <feFuncB type="table" tableValues="1 0" />
                            </feComponentTransfer>
                        </filter>
                    </defs>
                    <path fillRule="evenodd" clipRule="evenodd" fill="inherit" d=" M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                    <path d="m10 15 5-3-5-3z" fill="inherit" filter="url(#invert)" />
                </svg>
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
