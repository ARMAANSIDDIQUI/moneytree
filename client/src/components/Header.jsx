import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [blogDropdownOpen, setBlogDropdownOpen] = useState(false);

  return (
    <>
      <div className="socialLinks">
        <ul>
          <li>
            <a target="_blank" href="https://www.facebook.com/moneytreerealty/" className="social-link" rel="noreferrer">
              <i className="bi bi-facebook"></i>
            </a>
          </li>
          <li>
            <a target="_blank" href="https://www.linkedin.com/company/moneytree-realty/" className="social-link" rel="noreferrer">
              <i className="bi bi-linkedin"></i>
            </a>
          </li>
          <li>
            <a target="_blank" href="https://www.instagram.com/moneytreerealtyofficial/" className="social-link" rel="noreferrer">
              <i className="bi bi-instagram"></i>
            </a>
          </li>
          <li>
            <a target="_blank" href="https://www.youtube.com/@Moneytreerealtyofficial" className="social-link" rel="noreferrer">
              <i className="bi bi-youtube"></i>
            </a>
          </li>
        </ul>
      </div>

      <header className="custom-header scrolled" id="mainHeader">
        <div className="custom-logo">
          <Link to="/">
            <img src="/assets/img/christmas-logo.png" alt="Best Real Estate Property Consultant in Delhi/NCR" />
          </Link>
        </div>
        <nav className="custom-nav">
          <ul className="custom-menu">
            <li><Link to="/">Home</Link></li>

            <li className="custom-dropdown">
              <Link to="/projects">Projects</Link>
              <ul className="custom-submenu">
                <li><Link to="/projects">All</Link></li>
                <li>
                  <Link to="/category/residential-property">Residential</Link>
                  <ul className="custom-sub-submenu">
                    <li><Link to="/category/residential-property-for-sale-noida">Noida</Link></li>
                    <li><Link to="/category/residential-property-for-sale-greater-noida">Greater Noida</Link></li>
                    <li><Link to="/category/residential-property-for-sale-gurgaon">Gurugram</Link></li>
                    <li><Link to="/category/residential-property-for-sale-mumbai">Mumbai</Link></li>
                    <li><Link to="/category/residential-property-for-sale-pune">Pune</Link></li>
                    <li><Link to="/category/residential-property-for-sale-lucknow">Lucknow</Link></li>
                    <li><Link to="/category/residential-property-for-sale-goa">Goa</Link></li>
                  </ul>
                </li>
                <li>
                  <Link to="/category/commercial-property">Commercial</Link>
                  <ul className="custom-sub-submenu">
                    <li><Link to="/category/commercial-property-for-sale-noida">Noida</Link></li>
                    <li><Link to="/category/commercial-property-for-sale-greater-noida">Greater Noida</Link></li>
                    <li><Link to="/category/commercial-property-for-sale-gurgaon">Gurugram</Link></li>
                    <li><Link to="/category/commercial-property-for-sale-mumbai">Mumbai</Link></li>
                    <li><Link to="/category/commercial-property-for-sale-pune">Pune</Link></li>
                    <li><Link to="/category/commercial-property-for-sale-lucknow">Lucknow</Link></li>
                    <li><Link to="/category/commercial-property-for-sale-goa">Goa</Link></li>
                  </ul>
                </li>
                <li>
                  <Link to="/category/studio-apartments">Studio Apartments</Link>
                  <ul className="custom-sub-submenu">
                    <li><Link to="/category/studio-apartments-for-sale-noida">Noida</Link></li>
                    <li><Link to="/category/studio-apartments-for-sale-greater-noida">Greater Noida</Link></li>
                    <li><Link to="/category/studio-apartments-for-sale-gurgaon">Gurugram</Link></li>
                    <li><Link to="/category/studio-apartments-for-sale-mumbai">Mumbai</Link></li>
                    <li><Link to="/category/studio-apartments-for-sale-pune">Pune</Link></li>
                    <li><Link to="/category/studio-apartments-for-sale-lucknow">Lucknow</Link></li>
                    <li><Link to="/category/studio-apartments-for-sale-goa">Goa</Link></li>
                  </ul>
                </li>
                <li>
                  <Link to="/category/plots">Plots</Link>
                  <ul className="custom-sub-submenu">
                    <li><Link to="/category/plots-for-sale-noida">Noida</Link></li>
                    <li><Link to="/category/plots-for-sale-greater-noida">Greater Noida</Link></li>
                    <li><Link to="/category/plots-for-sale-gurgaon">Gurugram</Link></li>
                    <li><Link to="/category/plots-for-sale-mumbai">Mumbai</Link></li>
                    <li><Link to="/category/plots-for-sale-pune">Pune</Link></li>
                    <li><Link to="/category/plots-for-sale-lucknow">Lucknow</Link></li>
                    <li><Link to="/category/plots-for-sale-goa">Goa</Link></li>
                  </ul>
                </li>
              </ul>
            </li>

            <li><Link to="/csr">CSR</Link></li>

            <li 
              onMouseEnter={() => setBlogDropdownOpen(true)}
              onMouseLeave={() => setBlogDropdownOpen(false)}
            >
              <Link to="/blog">Blog</Link>
              <div className={`blog-dropdown ${blogDropdownOpen ? 'active' : ''}`} style={{ display: blogDropdownOpen ? 'block' : 'none' }}>
                <Link to="/blog/real-estate-investment-a-comprehensive-guide-on-real-estate">
                  <div className="blog-dropdown-blog">
                    <div className="blog-dropdown-text">
                      <p className="blog-dropdown-title">Real Estate Investment : A Comprehensive Guide on Real Estate</p>
                      <p className="blog-dropdown-description">Booming real estate investment market with top developers like M3M, Godrej, Sikka, property inves...</p>
                    </div>
                    <img src="/blog/assets/real-estate-investment-a-comprehensive-guide-on-real-estate.webp" alt="Real Estate Investment" className="blog-dropdown-image" />
                  </div>
                </Link>
                <Link to="/blog/property-in-greater-noida">
                  <div className="blog-dropdown-blog">
                    <div className="blog-dropdown-text">
                      <p className="blog-dropdown-title">Property in Greater Noida | Buy Residential and Commercial Properties</p>
                      <p className="blog-dropdown-description">Discover the best RERA-approved residential and commercial real estate in Greater Noida, close to...</p>
                    </div>
                    <img src="/blog/assets/property-in-greater-noida-banner.webp" alt="Property in Greater Noida" className="blog-dropdown-image" />
                  </div>
                </Link>
                <Link to="/blog/lease-vs-buy-commercial-real-estate">
                  <div className="blog-dropdown-blog">
                    <div className="blog-dropdown-text">
                      <p className="blog-dropdown-title">Lease vs Buy Commercial Real Estate Investors</p>
                      <p className="blog-dropdown-description">Make smarter commercial real estate decisions with our detailed lease vs buy analysis. Explore up...</p>
                    </div>
                    <img src="/blog/assets/lease-vs-buy-commercial-real-estate-banner.webp" alt="Lease vs Buy Commercial Real Estate" className="blog-dropdown-image" />
                  </div>
                </Link>
              </div>
            </li>

            <li><Link to="/career">Career</Link></li>
            <li><Link to="/contact">Contact</Link></li>

            <li className="custom-dropdown">
              <p>Others</p>
              <ul className="custom-submenu">
                <li><Link to="/about-us">About</Link></li>
                <li><Link to="/vision-and-mission">Vision & Mission</Link></li>
                <li><Link to="/awards">Awards</Link></li>
                <li><Link to="/associated-developers">Developers</Link></li>
                <li><Link to="/event">Event</Link></li>
                <li><Link to="/media">Testimonials</Link></li>
              </ul>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
};

export default Header;
