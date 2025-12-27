import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  
  // Mobile Menu State: 'main', 'projects', 'others'
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState(null);
  
  // Projects Dropdown State (Mobile)
  const [activeProjectDropdown, setActiveProjectDropdown] = useState({
    cities: true, // Default active as per static HTML
    configuration: true // Default active as per static HTML
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
      setActiveMobileSubmenu(null); // Reset submenu on close
    } else {
      setMobileMenuOpen(true);
    }
  };

  const openSubmenu = (menuName) => {
    setActiveMobileSubmenu(menuName);
  };

  const closeSubmenu = () => {
    setActiveMobileSubmenu(null);
  };

  const toggleProjectDropdown = (dropdownName) => {
    setActiveProjectDropdown(prev => ({
      ...prev,
      [dropdownName]: !prev[dropdownName]
    }));
  };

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

      <header className={`custom-header ${!isHomePage || isScrolled ? 'scrolled' : ''}`} id="mainHeader">
        <div className="custom-logo">
          <Link to="/">
            <img src="/assets/img/christmas-logo.png" alt="Best Real Estate Property Consultant in Delhi/NCR" />
          </Link>
        </div>
        <nav className="custom-nav">
          <ul className="custom-menu">
            <li><Link to="/">Home</Link></li>

            <li className="custom-dropdown">
              <Link to="/top-real-estate-property-consultant-in-india">Projects</Link>

              <ul className="custom-submenu">
                <li>
                  <Link to="/top-real-estate-property-consultant-in-india">All</Link>
                </li>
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

            <li>
              <Link to="/blog">Blog</Link>
              <div className="blog-dropdown">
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
              <p className="p-0 m-0">Others</p>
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

        <div className="custom-actions">
          <div className="custom-search">
            <svg id="searchIcon" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="bi bi-search" viewBox="0 0 16 16" onClick={() => setSearchOpen(!searchOpen)}>
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
            </svg>
            <a target="_blank" href="tel:+919732300007" className="custom-contact track-button" rel="noreferrer" data-button-name="desktop header cta" data-button-id="button1">
              <i className="bi bi-telephone-fill"></i>+91-9732300007
            </a>
            <div className={`mobile-hamburger ${mobileMenuOpen ? 'active' : ''}`} id="mobileHamburgerIcon" onClick={toggleMobileMenu}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`} id="mobileMenu">
        <button className="mobile-menu-close" id="mobileMenuClose" aria-label="Close menu" onClick={toggleMobileMenu}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        <div className="custom-logo">
          <Link to="/">
            <img src="/assets/img/christmas-logo.png" alt="Best Real Estate Property Consultant in Delhi/NCR" />
          </Link>
        </div>
        
        <nav className="mobile-nav">
          {/* Main Menu - hidden when a submenu is active */}
          <ul className={`main-menu ${activeMobileSubmenu ? 'hidden' : ''}`}>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/media">Testimonials</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/csr">CSR</Link></li>
            <li><Link to="/career">Career</Link></li>
            
            <li>
              <span className="has-submenu" onClick={() => openSubmenu('projects')}>
                Projects
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </span>
            </li>
            
            <li>
              <span className="has-submenu" onClick={() => openSubmenu('others')}>
                More
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </span>
            </li>

            {/* mobile menu number */}
            <li>
              <a href="tel:+919732300007" target="_blank" className="mobile-phone track-button" rel="noreferrer" data-button-name="mobile header cta" data-button-id="button3">
                <i className="bi bi-telephone-fill"></i>+91-9732300007
              </a>
            </li>
          </ul>

          {/* Projects Submenu */}
          <div className={`mobile-submenu ${activeMobileSubmenu === 'projects' ? 'active' : ''}`} id="submenuProjects">
            <div className="submenu-header">
              <button className="back-button" onClick={closeSubmenu}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left">
                  <path d="m12 19-7-7 7-7" />
                  <path d="M19 12H5" />
                </svg>
                <span>Projects</span>
              </button>
            </div>
            
            <ul className="projects-submenu-list">
              <li className="projects-dropdown-item">
                <span className={`projects-dropdown-toggle ${activeProjectDropdown.cities ? 'active' : ''}`} onClick={() => toggleProjectDropdown('cities')}>
                  Best Cities
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="projects-chevron-down">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
                <div className={`projects-mobile-dropdown ${activeProjectDropdown.cities ? 'active' : ''}`} id="citiesDropdown">
                  <div className="projects-dropdown-grid">
                    <Link to="/category/projects-in-noida">Noida</Link>
                    <Link to="/category/projects-in-gurgaon">Gurugram</Link>
                    <Link to="/category/projects-in-lucknow">Lucknow</Link>
                    <Link to="/category/projects-in-pune">Pune</Link>
                    <Link to="/category/projects-in-mumbai">Mumbai</Link>
                    <Link to="/category/projects-in-greater-noida">Greater Noida</Link>
                    <Link to="/category/projects-in-goa">Goa</Link>
                  </div>
                </div>
              </li>
              
              <li className="projects-dropdown-item">
                <span className={`projects-dropdown-toggle ${activeProjectDropdown.configuration ? 'active' : ''}`} onClick={() => toggleProjectDropdown('configuration')}>
                  Configuration
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="projects-chevron-down">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
                <div className={`projects-mobile-dropdown ${activeProjectDropdown.configuration ? 'active' : ''}`} id="configurationDropdown">
                  <div className="projects-dropdown-grid">
                    <Link to="/category/residential-property">Residential</Link>
                    <Link to="/category/commercial-property">Commercial</Link>
                    <Link to="/category/studio-apartments">Studio Apartments</Link>
                    <Link to="/category/plots">Plots</Link>
                  </div>
                </div>
              </li>
              
              <li className="projects-view-all-item">
                <Link to="/top-real-estate-property-consultant-in-india" className="projects-view-all-btn">View All</Link>
              </li>
            </ul>
          </div>

          {/* Others Submenu */}
          <div className={`mobile-submenu ${activeMobileSubmenu === 'others' ? 'active' : ''}`} id="submenuOthers">
            <div className="submenu-header">
              <button className="back-button" onClick={closeSubmenu}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left">
                  <path d="m12 19-7-7 7-7" />
                  <path d="M19 12H5" />
                </svg>
                <span>More Pages</span>
              </button>
            </div>
            <ul>
              <li><Link to="/about-us">About</Link></li>
              <li><Link to="/vision-and-mission">Vision</Link></li>
              <li><Link to="/awards">Awards</Link></li>
              <li><Link to="/associated-developers">Developers</Link></li>
              <li><Link to="/event">Event</Link></li>
            </ul>
          </div>
        </nav>
      </div>

      {/* Search Container */}
      <div id="searchContainer" className="search-container" style={{ display: searchOpen ? 'block' : 'none' }}>
        <div className="search-wrapper">
          <form id="searchForm" className="search-form">
            <input type="text" name="q" id="searchInput" className="search-input" placeholder="Search..." />
            <button type="submit" className="search-submit-btn">Search</button>
            <button type="button" id="closeSearch" className="search-close-btn" onClick={() => setSearchOpen(false)}>
              <i className="bi bi-x-lg"></i>
            </button>
          </form>
          <div id="searchPreview" className="search-preview"></div>
        </div>
      </div>
    </>
  );
};

export default Header;
