import React, { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import Swiper from 'swiper/bundle';
import 'swiper/css/bundle';

const Home = () => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    property_type: '',
    message: '',
    consent: true
  });
  const [snowflakes, setSnowflakes] = useState([]);
  const [chatLights, setChatLights] = useState([]);

  // Auto-show form logic
  useEffect(() => {
    const timer = setTimeout(() => {
        const storedStatus = localStorage.getItem('formStatus');
        let shouldShow = true;
        if (storedStatus) {
            try {
                const { type, timestamp } = JSON.parse(storedStatus);
                const now = Date.now();
                if (type === "closed" && now - timestamp < 600000) shouldShow = false;
                if (type === "submitted" && now - timestamp < 1800000) shouldShow = false;
            } catch(e) {}
        }
        if (shouldShow) setShowForm(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  // Snowfall & Lights Effect
  useEffect(() => {
    // Basic snowflake generation for visual parity
    const flakes = [];
    for(let i=0; i<12; i++) {
        flakes.push({
            id: i,
            left: Math.random() * 100,
            duration: 8 + Math.random() * 6,
            delay: Math.random() * 5,
            drift: (Math.random() - 0.5) * 16,
            size: 0.8 + Math.random() * 0.7
        });
    }
    setSnowflakes(flakes);

    // Chat lights
    const lights = [];
    const colors = ['red', 'gold', 'green', 'blue'];
    for(let i=0; i<18; i++) {
        const angle = (i / 18) * 2 * Math.PI - Math.PI / 2;
        const x = Math.cos(angle) * 32 + 35 - 2;
        const y = Math.sin(angle) * 32 + 35 - 3;
        const rotation = (angle * 180 / Math.PI) - 90;
        lights.push({ id: i, x, y, rotation, color: colors[i % 4], delay: i * 0.12 });
    }
    setChatLights(lights);
  }, []);

  useEffect(() => {
    new Swiper('.propertySwiper', {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 40,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 50,
        },
      },
    });

    new Swiper('.developerSwiper', {
      slidesPerView: 2,
      spaceBetween: 10,
      loop: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      breakpoints: {
        640: {
          slidesPerView: 3,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 4,
          spaceBetween: 40,
        },
        1024: {
          slidesPerView: 5,
          spaceBetween: 50,
        },
      },
    });

    new Swiper('.blogSwiper', {
        slidesPerView: 1,
        spaceBetween: 10,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 30,
            },
        }
    });

    new Swiper('.testimonialsSwiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        navigation: {
            nextEl: '.testimonial-next',
            prevEl: '.testimonial-prev',
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
                spaceBetween: 30,
            }
        }
    });

    // Our Projects Slider Logic
    window.slideImages = (cardIndex, direction) => {
        const sliders = document.querySelectorAll('.images-wrapper');
        if (sliders[cardIndex]) {
            const slider = sliders[cardIndex];
            const scrollAmount = slider.clientWidth;
            slider.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
        }
    };

    // Remove global top padding for Home page (Hero section fix)
    document.documentElement.style.paddingTop = '0';
    return () => {
        document.documentElement.style.paddingTop = ''; // Revert on unmount
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Simulate submission
    localStorage.setItem('formStatus', JSON.stringify({ type: "submitted", timestamp: Date.now() }));
    setShowForm(false);
    alert('Thank you! Your message has been sent.');
  };

  const closeForm = () => {
      localStorage.setItem('formStatus', JSON.stringify({ type: "closed", timestamp: Date.now() }));
      setShowForm(false);
  };

  return (
    <div>
        {/* Snowfall Container */}
        <div id="snowfall-container" style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', overflow: 'hidden', pointerEvents: 'none', zIndex: 9999 }}>
            {snowflakes.map(flake => (
                <div key={flake.id} className="snowflake" style={{
                    position: 'fixed', top: '-50px', color: 'white', fontSize: `${flake.size}em`, opacity: 0.8,
                    left: `${flake.left}vw`,
                    animation: `fall ${flake.duration}s linear infinite`,
                    animationDelay: `${flake.delay}s`,
                    transform: `translateX(${flake.drift}vw)`
                }}>❄</div>
            ))}
            <style>{`
                @keyframes fall {
                    to { transform: translateX(var(--horizontal-drift)) translateY(100vh) rotate(var(--rotation)); }
                }
            `}</style>
        </div>

      <Hero />
      
      {/* Featured Properties Carousel */}
      <div className="full-width-bg">
        <div className="property-carousel">
          <p className="fakeTitle">
            Featured<span className="bg-green">Properties</span>
          </p>

          <div className="swiper-container propertySwiper">
            <div className="swiper-wrapper">
              
              <div className="swiper-slide">
                <a href="propertydetail/m3m-jewel-crest-sector-97-noida.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/m3mjewelcrest1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/m3mjewelcrest2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/m3mjewelcrest3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Residential</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      M3M Jewel Crest
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        M3M India Pvt. Ltd.
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      ₹6 Cr onwards<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Sector 97, Noida - 201303</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/m3m-jewel-crest-sector-97-noida.html" className="action-btn view-details" aria-label="Open M3M Jewel Crest details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/kolte-patil-life-republic-aros.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/koltepatilaros1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/koltepatilaros2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/koltepatilaros3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Residential</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      Life Republic Aros
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Kolte Patil Developers
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      On Request<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucude-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Hinjewadi, Pune - 411057</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/kolte-patil-life-republic-aros.html" className="action-btn view-details" aria-label="Open Life Republic Aros details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/svg-town-square-greater-noida.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/svgtownsquare1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/svgtownsquare2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/svgtownsquare3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Commercial</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      SVG Town Square
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        SVG Group
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      ₹30 Lakhs onwards<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Alpha 2, Greater Noida - 201310</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/svg-town-square-greater-noida.html" className="action-btn view-details" aria-label="Open SVG Town Square details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/tulip-monsella-sector-53-gurgaon.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/tulipmonsella1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/tulipmonsella2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/tulipmonsella3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Residential</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      Tulip Monsella Sector 53 Gurgaon
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Tulip Infratech Pvt. Ltd.
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      Rs. 8.2 Cr+*<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Sector 53, Gurugram - 122002</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/tulip-monsella-sector-53-gurgaon.html" className="action-btn view-details" aria-label="Open Tulip Monsella Sector 53 Gurgaon details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/elan-miracle-sector-84-gurgaon.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/elanmiracle1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/elanmiracle2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/elanmiracle3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Mixed Use Property</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      Elan Miracle Sector 84 Gurgaon
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Elan Group
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      On Request<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Sector 84, Gurugram - 122004</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/elan-miracle-sector-84-gurgaon.html" className="action-btn view-details" aria-label="Open Elan Miracle Sector 84 Gurgaon details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/trehan-iris-broadway-greno-west.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/trehanirisbroadway1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/trehanirisbroadway2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/trehanirisbroadway3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Commercial</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      Trehan Iris Broadway Greno West
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Trehan IRIS
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      On Request<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Ecotech 12, Greater Noida - 201306</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/trehan-iris-broadway-greno-west.html" className="action-btn view-details" aria-label="Open Trehan Iris Broadway Greno West details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/godrej-zenith.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/godrejzenith1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/godrejzenith2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/godrejzenith3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Residential</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      Godrej Zenith Sector 89 Gurgaon
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Godrej Properties
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      ₹1.45 Cr onwards<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Sector 89, Gurugram - 122505</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/godrej-zenith.html" className="action-btn view-details" aria-label="Open Godrej Zenith Sector 89 Gurgaon details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/emaar-elite-oasis-lucknow.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/emaaroasis1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/emaaroasis2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/emaaroasis3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Residential</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      Emaar Elite Oasis Lucknow
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Emaar India Limited
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      On Request<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Gomti Greens, Sector-7, Lucknow - 226010</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/emaar-elite-oasis-lucknow.html" className="action-btn view-details" aria-label="Open Emaar Elite Oasis Lucknow details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/shapoorji-pallonji-bkc-9-bandra.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/sprebkc9bandra1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/sprebkc9bandra2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/sprebkc9bandra3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Residential</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      Shapoorji Pallonji BKC 9
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Shapoorji Pallonji Real Estate (SPRE) and Vakratunda Buildcon Private Ltd. (VBPL)
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      On Request<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Bandra East, Mumbai - 400051</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/shapoorji-pallonji-bkc-9-bandra.html" className="action-btn view-details" aria-label="Open Shapoorji Pallonji BKC 9 details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/delta-bhagwati-navi-mumbai.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/deltabhagwati1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/deltabhagwati2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/deltabhagwati3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Residential</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      Delta Bhagwati Navi Mumbai
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Delta Group, Bhagwati Group, Pyramid Group
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      ₹1.49 crore onwards<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Airoli, Mumbai - 400708</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/delta-bhagwati-navi-mumbai.html" className="action-btn view-details" aria-label="Open Delta Bhagwati Navi Mumbai details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/micl-aaradhya-high-park.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/miclhighpark1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/miclhighpark2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/miclhighpark3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Residential</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      MICL Aaradhya High Park
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Man Infraconstruction Limited (MICL)
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      On Request<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Mira Road, Mumbai - 401107</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/micl-aaradhya-high-park.html" className="action-btn view-details" aria-label="Open MICL Aaradhya High Park details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/shri-ram-krishna-garden.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/shriramkrishnagarden1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/shriramkrishnagarden2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/shriramkrishnagarden3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Residential</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      Shri Ram Krishna Garden
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Shree Salasar Sahakar and Mirchandani Group
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      On Request<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Mira Road East, Mumbai - 401107</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/shri-ram-krishna-garden.html" className="action-btn view-details" aria-label="Open Shri Ram Krishna Garden details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/signature-global-twin-tower-dxp.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/twintowerdxp1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/twintowerdxp2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/twintowerdxp3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Residential</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      Signature Global Twin Tower DXP
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Signature Global
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      On Request<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Sector 84, Gurugram - 122004</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/signature-global-twin-tower-dxp.html" className="action-btn view-details" aria-label="Open Signature Global Twin Tower DXP details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/civitech-santoni-greater-noida.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/civitechsantoni1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/civitechsantoni2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/civitechsantoni3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Commercial</span>
                      <span className="property-type-label">Studio Apartments</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      Civitech Santoni Greater Noida West
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Civitech Developers
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      On Request<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Sector 16B, Greater Noida West - 201009</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/civitech-santoni-greater-noida.html" className="action-btn view-details" aria-label="Open Civitech Santoni Greater Noida West details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/godrej-riverine-sector-44-noida.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/godrejriverine1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/godrejriverine2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/godrejriverine3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Residential</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      Godrej Riverine Sector 44 Noida
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Godrej Properties
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      ₹7.30 Cr+<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Sector 44, Noida - 201301</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/godrej-riverine-sector-44-noida.html" className="action-btn view-details" aria-label="Open Godrej Riverine Sector 44 Noida details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/mahindra-codename-greenlife.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/mahindracodenamegreenlife1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/mahindracodenamegreenlife2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/mahindracodenamegreenlife3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Residential</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      Mahindra Codename GreenLife
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Mahindra Lifespaces Developers
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      ₹ 49.5 lac onwards<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Kalyan, Rajnouli, Maharashtra - 421302</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/mahindra-codename-greenlife.html" className="action-btn view-details" aria-label="Open Mahindra Codename GreenLife details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/elan-the-presidential-sector-106-gurgaon.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/elanpresidential1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/elanpresidential2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/elanpresidential3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Residential</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      Elan The Presidential
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Elan Group
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      On Request<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Sector 106, Gurugram - 122017</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/elan-the-presidential-sector-106-gurgaon.html" className="action-btn view-details" aria-label="Open Elan The Presidential details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/devika-vibe-panache-bazaar.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/devikavibe1.jpg" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/devikavibe2.jpg" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/devikavibe3.jpg" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Commercial</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      Devika VIBE | Panache Bazaar
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Devika Group
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      60 Lac+<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Sector 110, Noida - 201304</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/devika-vibe-panache-bazaar.html" className="action-btn view-details" aria-label="Open Devika VIBE | Panache Bazaar details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/l-t-elixir-reserve.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/ltelixir1.jpg" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/ltelixir2.png" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/ltelixir3.jpg" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Residential</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      L&amp;T Elixir Reserve
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        L&amp;T Realty
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      on request<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Powai, Mumbai - 400076</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/l-t-elixir-reserve.html" className="action-btn view-details" aria-label="Open L&amp;T Elixir Reserve details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/m3m-mansion-sector-113.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/m3mmansion1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/m3mmansion2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/m3mmansion3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Residential</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      M3M Mansion Sector 113
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        M3M Group
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      ₹4.5 Cr+<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Sector 113, Gurugram - 122017</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/m3m-mansion-sector-113.html" className="action-btn view-details" aria-label="Open M3M Mansion Sector 113 details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/elan-imperial-sector-82.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/elanimperial1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/elanimperial2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/elanimperial3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Commercial</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      Elan Imperial Sector 82
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Elan Group
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      ₹2 Cr+<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Sector 82, Gurugram - 122012</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/elan-imperial-sector-82.html" className="action-btn view-details" aria-label="Open Elan Imperial Sector 82 details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/m3m-the-line-sector-72-noida.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/m3mtheline1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/m3mtheline2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/m3mtheline3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Commercial</span>
                      <span className="property-type-label">Studio Apartments</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      M3M The Line Sector 72 Noida
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        M3M Group
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      80 Lac+<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Sector 72, Noida - 201301</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/m3m-the-line-sector-72-noida.html" className="action-btn view-details" aria-label="Open M3M The Line Sector 72 Noida details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/m3m-the-cullinan-sector-94-noida.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/m3mcullinan1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/m3mcullinan2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/m3mcullinan3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Residential</span>
                      <span className="property-type-label">Commercial</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      M3M The Cullinan Sector 94 Noida
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        M3M Group
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      1 Cr+<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Sector 94, Noida - 201301</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/m3m-the-cullinan-sector-94-noida.html" className="action-btn view-details" aria-label="Open M3M The Cullinan Sector 94 Noida details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
              <div className="swiper-slide">
                <a href="propertydetail/paras-avenue-sector-129-noida.html">
                  <div className="featured-property-images">
                    <img src="/assets/img/projectdetails/parasavenue1.webp" alt="Featured Property Image" />
                    <img src="/assets/img/projectdetails/parasavenue2.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                    <img src="/assets/img/projectdetails/parasavenue3.webp" alt="Featured Property Image" style={{ display: 'none' }} />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      <span className="property-type-label">Commercial</span>
                    </div>
                    <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                      Paras Avenue Sector 129 Noida
                      <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                        <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                        </svg>
                        Paras Buildtech
                      </span>
                    </h3>
                    <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                      60 Lac+<span aria-hidden="true">*</span>
                      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: '0.875rem', color: '#444' }}>Sector 129, Noida - 201304</span>
                    </div>
                    <div className="action-row">
                      <a href="propertydetail/paras-avenue-sector-129-noida.html" className="action-btn view-details" aria-label="Open Paras Avenue Sector 129 Noida details">
                        View Details
                      </a>
                      <button className="action-btn share-btn" type="button" aria-label="Share">
                        <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </a>
              </div>
            
              {/* Additional property slides would be repeated here */}
            </div>
            <div className="swiper-button-next">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M7.04 1.96a1 1 0 0 0-1.497 1.32l.083.094L10.253 8l-4.627 4.626a1 1 0 0 0-.083 1.32l.083.094a1 1 0 0 0 1.32.084l.094-.084 5.334-5.333a1 1 0 0 0 .083-1.32l-.083-.094L7.04 1.96Z"></path>
                </svg>
            </div>
            <div className="swiper-button-prev">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M8.96 1.96a1 1 0 0 1 1.497 1.32l-.083.094L5.747 8l4.627 4.626a1 1 0 0 1 .083 1.32l-.083.094a1 1 0 0 1-1.32.084l-.094-.084-5.334-5.333a1 1 0 0 1-.083-1.32l.083-.094L8.96 1.96Z"></path>
                </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="heading-section">
          <h1 className="golden-text">BEST REAL ESTATE PROPERTY <br /> CONSULTANT IN DELHI/NCR</h1>
          <p>
              Best Real Estate Consultant in Delhi/NCR, The MONEYTREE REALTY SERVICES LTD.(RERA REG.), comprises
              a group of proficient professionals to provide the world-class Real Estate Service.
              <br />
              Under the leadership of renowned Real Estate Tycoon <b>Mr. Sachin Arora</b>, We at MONEYTREE REALTY
              SERVICES LTD.(RERA REG.) works with great enthusiasm and provides a diverse catalogue of properties
              from residential to commercial.
          </p>
          <a href="/contact" className="cta-button">Contact Us Today</a>
      </div>

      {/* Property Container Grid (Our Projects) */}
      <div className="property-container">
          <p className="fakeTitle">
              Our <span className="bg-green">Projects</span>
          </p>
          <div className="properties-grid" id="propertiesGrid">
            <div className="new-property-card" style={{ borderRadius: '1rem', boxShadow: 'rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px', overflow: 'hidden' }}>
              <a href="propertydetail/m3m-jewel-crest-sector-97-noida.html">
                <div className="featured-property-images-slider" style={{ position: 'relative' }}>
                  <div className="images-wrapper" style={{ display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory', scrollBehavior: 'smooth', scrollbarWidth: 'none' }}>
                    <img src="/assets/img/projectdetails/m3mjewelcrest1.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                    <img src="/assets/img/projectdetails/m3mjewelcrest2.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                    <img src="/assets/img/projectdetails/m3mjewelcrest3.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                  </div>
                  <button className="slider-btn prev-btn" onClick={(e) => { e.preventDefault(); window.slideImages(0, -1); }} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <button className="slider-btn next-btn" onClick={(e) => { e.preventDefault(); window.slideImages(0, 1); }} style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </div>
                <div style={{ padding: '24px' }}>
                  <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                    <span className="property-type-label">Residential</span>
                  </div>
                  <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                    M3M Jewel Crest
                    <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                      <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                      </svg>
                      M3M India Pvt. Ltd.
                    </span>
                  </h3>
                  <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                    ₹6 Cr onwards<span aria-hidden="true">*</span>
                    <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span style={{ fontSize: '0.875rem', color: '#444' }}>Sector 97, Noida - 201303</span>
                  </div>
                  <div className="action-row">
                    <a href="propertydetail/m3m-jewel-crest-sector-97-noida.html" className="action-btn view-details" aria-label="Open M3M Jewel Crest details">
                      View Details
                    </a>
                    <button className="action-btn share-btn" type="button" aria-label="Share">
                      <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </a>
            </div>
            <div className="new-property-card" style={{ borderRadius: '1rem', boxShadow: 'rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px', overflow: 'hidden' }}>
              <a href="propertydetail/kolte-patil-life-republic-aros.html">
                <div className="featured-property-images-slider" style={{ position: 'relative' }}>
                  <div className="images-wrapper" style={{ display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory', scrollBehavior: 'smooth', scrollbarWidth: 'none' }}>
                    <img src="/assets/img/projectdetails/koltepatilaros1.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                    <img src="/assets/img/projectdetails/koltepatilaros2.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                    <img src="/assets/img/projectdetails/koltepatilaros3.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                  </div>
                  <button className="slider-btn prev-btn" onClick={(e) => { e.preventDefault(); window.slideImages(1, -1); }} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <button className="slider-btn next-btn" onClick={(e) => { e.preventDefault(); window.slideImages(1, 1); }} style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </div>
                <div style={{ padding: '24px' }}>
                  <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                    <span className="property-type-label">Residential</span>
                  </div>
                  <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                    Life Republic Aros
                    <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                      <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                      </svg>
                      Kolte Patil Developers
                    </span>
                  </h3>
                  <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                    On Request<span aria-hidden="true">*</span>
                    <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span style={{ fontSize: '0.875rem', color: '#444' }}>Hinjewadi, Pune - 411057</span>
                  </div>
                  <div className="action-row">
                    <a href="propertydetail/kolte-patil-life-republic-aros.html" className="action-btn view-details" aria-label="Open Life Republic Aros details">
                      View Details
                    </a>
                    <button className="action-btn share-btn" type="button" aria-label="Share">
                      <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </a>
            </div>
            <div className="new-property-card" style={{ borderRadius: '1rem', boxShadow: 'rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px', overflow: 'hidden' }}>
              <a href="propertydetail/svg-town-square-greater-noida.html">
                <div className="featured-property-images-slider" style={{ position: 'relative' }}>
                  <div className="images-wrapper" style={{ display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory', scrollBehavior: 'smooth', scrollbarWidth: 'none' }}>
                    <img src="/assets/img/projectdetails/svgtownsquare1.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                    <img src="/assets/img/projectdetails/svgtownsquare2.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                    <img src="/assets/img/projectdetails/svgtownsquare3.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                  </div>
                  <button className="slider-btn prev-btn" onClick={(e) => { e.preventDefault(); window.slideImages(2, -1); }} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <button className="slider-btn next-btn" onClick={(e) => { e.preventDefault(); window.slideImages(2, 1); }} style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </div>
                <div style={{ padding: '24px' }}>
                  <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                    <span className="property-type-label">Commercial</span>
                  </div>
                  <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                    SVG Town Square
                    <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                      <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                      </svg>
                      SVG Group
                    </span>
                  </h3>
                  <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                    ₹30 Lakhs onwards<span aria-hidden="true">*</span>
                    <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span style={{ fontSize: '0.875rem', color: '#444' }}>Alpha 2, Greater Noida - 201310</span>
                  </div>
                  <div className="action-row">
                    <a href="propertydetail/svg-town-square-greater-noida.html" className="action-btn view-details" aria-label="Open SVG Town Square details">
                      View Details
                    </a>
                    <button className="action-btn share-btn" type="button" aria-label="Share">
                      <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </a>
            </div>
            <div className="new-property-card" style={{ borderRadius: '1rem', boxShadow: 'rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px', overflow: 'hidden' }}>
              <a href="propertydetail/tulip-monsella-sector-53-gurgaon.html">
                <div className="featured-property-images-slider" style={{ position: 'relative' }}>
                  <div className="images-wrapper" style={{ display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory', scrollBehavior: 'smooth', scrollbarWidth: 'none' }}>
                    <img src="/assets/img/projectdetails/tulipmonsella1.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                    <img src="/assets/img/projectdetails/tulipmonsella2.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                    <img src="/assets/img/projectdetails/tulipmonsella3.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                  </div>
                  <button className="slider-btn prev-btn" onClick={(e) => { e.preventDefault(); window.slideImages(3, -1); }} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <button className="slider-btn next-btn" onClick={(e) => { e.preventDefault(); window.slideImages(3, 1); }} style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </div>
                <div style={{ padding: '24px' }}>
                  <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                    <span className="property-type-label">Residential</span>
                  </div>
                  <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                    Tulip Monsella Sector 53 Gurgaon
                    <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                      <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                      </svg>
                      Tulip Infratech Pvt. Ltd.
                    </span>
                  </h3>
                  <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                    Rs. 8.2 Cr+*<span aria-hidden="true">*</span>
                    <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span style={{ fontSize: '0.875rem', color: '#444' }}>Sector 53, Gurugram - 122002</span>
                  </div>
                  <div className="action-row">
                    <a href="propertydetail/tulip-monsella-sector-53-gurgaon.html" className="action-btn view-details" aria-label="Open Tulip Monsella Sector 53 Gurgaon details">
                      View Details
                    </a>
                    <button className="action-btn share-btn" type="button" aria-label="Share">
                      <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </a>
            </div>
            <div className="new-property-card" style={{ borderRadius: '1rem', boxShadow: 'rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px', overflow: 'hidden' }}>
              <a href="propertydetail/elan-miracle-sector-84-gurgaon.html">
                <div className="featured-property-images-slider" style={{ position: 'relative' }}>
                  <div className="images-wrapper" style={{ display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory', scrollBehavior: 'smooth', scrollbarWidth: 'none' }}>
                    <img src="/assets/img/projectdetails/elanmiracle1.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                    <img src="/assets/img/projectdetails/elanmiracle2.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                    <img src="/assets/img/projectdetails/elanmiracle3.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                  </div>
                  <button className="slider-btn prev-btn" onClick={(e) => { e.preventDefault(); window.slideImages(4, -1); }} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <button className="slider-btn next-btn" onClick={(e) => { e.preventDefault(); window.slideImages(4, 1); }} style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </div>
                <div style={{ padding: '24px' }}>
                  <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                    <span className="property-type-label">Mixed Use Property</span>
                  </div>
                  <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                    Elan Miracle Sector 84 Gurgaon
                    <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                      <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                      </svg>
                      Elan Group
                    </span>
                  </h3>
                  <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                    On Request<span aria-hidden="true">*</span>
                    <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span style={{ fontSize: '0.875rem', color: '#444' }}>Sector 84, Gurugram - 122004</span>
                  </div>
                  <div className="action-row">
                    <a href="propertydetail/elan-miracle-sector-84-gurgaon.html" className="action-btn view-details" aria-label="Open Elan Miracle Sector 84 Gurgaon details">
                      View Details
                    </a>
                    <button className="action-btn share-btn" type="button" aria-label="Share">
                      <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </a>
            </div>
            <div className="new-property-card" style={{ borderRadius: '1rem', boxShadow: 'rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px', overflow: 'hidden' }}>
              <a href="propertydetail/trehan-iris-broadway-greno-west.html">
                <div className="featured-property-images-slider" style={{ position: 'relative' }}>
                  <div className="images-wrapper" style={{ display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory', scrollBehavior: 'smooth', scrollbarWidth: 'none' }}>
                    <img src="/assets/img/projectdetails/trehanirisbroadway1.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                    <img src="/assets/img/projectdetails/trehanirisbroadway2.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                    <img src="/assets/img/projectdetails/trehanirisbroadway3.webp" alt="Featured Property Image" style={{ width: '100%', flexShrink: 0, scrollSnapAlign: 'start', objectFit: 'cover', height: '250px' }} />
                  </div>
                  <button className="slider-btn prev-btn" onClick={(e) => { e.preventDefault(); window.slideImages(5, -1); }} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <button className="slider-btn next-btn" onClick={(e) => { e.preventDefault(); window.slideImages(5, 1); }} style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </div>
                <div style={{ padding: '24px' }}>
                  <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                    <span className="property-type-label">Commercial</span>
                  </div>
                  <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#232323', marginBottom: '0.5rem' }}>
                    Trehan Iris Broadway Greno West
                    <span className="builder-label" style={{ color: '#6c757d', fontWeight: 600, fontSize: '0.85rem', display: 'block', marginTop: '2px' }}>
                      <svg style={{ verticalAlign: 'middle', marginRight: '5px' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                      </svg>
                      Trehan IRIS
                    </span>
                  </h3>
                  <span className="featured-property-price" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.95)', color: '#005b52', padding: '0.25em 0em', marginBottom: '0.75em', borderRadius: '1em', fontSize: '1.25rem', fontWeight: 'bold' }}>
                    On Request<span aria-hidden="true">*</span>
                    <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>Terms & conditions apply</span>
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: 600, borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin" aria-hidden="true">
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span style={{ fontSize: '0.875rem', color: '#444' }}>Ecotech 12, Greater Noida - 201306</span>
                  </div>
                  <div className="action-row">
                    <a href="propertydetail/trehan-iris-broadway-greno-west.html" className="action-btn view-details" aria-label="Open Trehan Iris Broadway Greno West details">
                      View Details
                    </a>
                    <button className="action-btn share-btn" type="button" aria-label="Share">
                      <svg className="icon-share" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <a href="/top-real-estate-property-consultant-in-india"
                style={{ display: 'inline-flex', width: '65%', alignItems: 'center', gap: '0.5em', color: '#005b52', fontWeight: 600, fontSize: '1.125rem', textDecoration: 'none', transition: 'color 0.3s', justifyContent: 'center' }}
                onMouseOver={(e) => e.target.style.color='#1A1A1A'} 
                onMouseOut={(e) => e.target.style.color='#20b96f'}>
                Explore more Premium Properties
                <i className="bi bi-arrow-right"></i>
            </a>
          </div>
          <div style={{ textAlign: 'center' }}>
              <a href="/top-real-estate-property-consultant-in-india"
                  style={{ display: 'inline-flex', width: '65%', alignItems: 'center', gap: '0.5em', color: '#005b52', fontWeight: 600, fontSize: '1.125rem', textDecoration: 'none', transition: 'color 0.3s', justifyContent: 'center' }}
                  onMouseOver={(e) => e.target.style.color='#1A1A1A'} 
                  onMouseOut={(e) => e.target.style.color='#20b96f'}>
                  Explore more Premium Properties
                  <i className="bi bi-arrow-right"></i>
              </a>
          </div>
      </div>

      <div className="why-choose-section">
          <h2>Why Only MoneyTree Realty?</h2>
          <div className="card-wrapper">
              <div className="choose-card">
                  <div className="image-wrapper">
                      <img src="/assets/img/home1/icon/trust.svg" alt="Trust Moneytree" />
                  </div>
                  <p className="title">Why Trust MoneyTree Realty</p>
                  <p className="description">MoneyTree Realty is the Best Real Estate Consultant in Delhi/NCR with a
                      record number of sales, sustaining quality service with the help of our dedicated property
                      consultants.</p>
              </div>
              <div className="choose-card">
                  <div className="image-wrapper">
                      <img src="/assets/img/home1/icon/customer.svg" alt="Customer oriented" />
                  </div>
                  <p className="title">Customer Oriented</p>
                  <p className="description">Our client-centric approach ensures properties tailored to your unique style,
                      budget, and preferences, making us the best real estate consultant in Delhi/NCR.</p>
              </div>
              <div className="choose-card">
                  <div className="image-wrapper">
                      <img src="/assets/img/home1/icon/tech.svg" alt="tech enabled" />
                  </div>
                  <p className="title">Tech Enabled</p>
                  <p className="description">Discover your dream property with listings matching your lifestyle and
                      budget, guided by the Best Real Estate Consultant in Delhi/NCR.</p>
              </div>
          </div>
      </div>

      <section className="section">
          <div className="container">
              <div className="text-center" style={{ marginBottom: '3rem' }}>
                  <h2 className="title">Meet Your <span>Real Estate Investment</span> Experts</h2>
                  <p className="lead"><span className="strong">Certified property experts</span> with deep market knowledge.
                      From first consultation to keys in hand — we’re with you every step.</p>
              </div>
              <div id="team-carousel" className="carousel">
                  <div className="stage">
                      <div className="viewport" id="viewport">
                          <div className="track" id="track">
                              <div className="slide">
                                  <div className="card">
                                      <img src="/assets/img/home1/jimmy-ramdev.webp" alt="Jimmy Ramdev" loading="lazy" />
                                      <div className="caption-wrap caption-fade" data-caption>
                                          <div className="caption-gradient"></div>
                                          <div className="caption">
                                              <h3 className="name golden-text">Jimmy Ramdev</h3>
                                              <p className="role">Director - Sales</p>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Developer Carousel */}
      <div className="full-width-bg">
          <div className="developer-carousel">
              <p className="fakeTitle">Our Deve<span className="bg-green">lopers</span></p>
              <div className="swiper-container developerSwiper">
                  <div className="swiper-wrapper">
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/dlf-limited">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/dlf-limited-logo.png"
                                          alt="DLF Limited" loading="lazy" />
                                  </div>
                                  <h3>DLF Limited</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/godrej-properties.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/godrej-properties-logo.png"
                                          alt="Godrej Properties" loading="lazy" />
                                  </div>
                                  <h3>Godrej Properties</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/mahindra-lifespaces-developers.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/mahindra-lifespaces-developers-logo.png"
                                          alt="Mahindra Lifespace Developers" loading="lazy" />
                                  </div>
                                  <h3>Mahindra Lifespace Developers</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/prestige-group.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/prestige-group-logo.png"
                                          alt="Prestige Group" loading="lazy" />
                                  </div>
                                  <h3>Prestige Group</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/m3m-group.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/m3m-group-logo.png"
                                          alt="M3M Group" loading="lazy" />
                                  </div>
                                  <h3>M3M Group</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/paras-buildtech.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/paras-buildtech-logo.png"
                                          alt="Paras Buildtech" loading="lazy" />
                                  </div>
                                  <h3>Paras Buildtech</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/devika-group.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/devika-group-logo.png"
                                          alt="Devika Group" loading="lazy" />
                                  </div>
                                  <h3>Devika Group</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/ace-group.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/ace-group-logo.png"
                                          alt="Ace Group" loading="lazy" />
                                  </div>
                                  <h3>Ace Group</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/ametek-buildtech.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/ametek-buildtech-logo.png"
                                          alt="Ametek Buildtech" loading="lazy" />
                                  </div>
                                  <h3>Ametek Buildtech</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/au-real-estate.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/au-real-estate-logo.png"
                                          alt="AU Real Estate" loading="lazy" />
                                  </div>
                                  <h3>AU Real Estate</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/axis-ecorp.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/axis-ecorp-logo.png"
                                          alt="Axis Ecorp" loading="lazy" />
                                  </div>
                                  <h3>Axis Ecorp</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/elan-group.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/elan-group-logo.png"
                                          alt="Elan Group" loading="lazy" />
                                  </div>
                                  <h3>Elan Group</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/krisumi-corporation.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/krisumi-corporation-logo.png"
                                          alt="Krisumi Corporation" loading="lazy" />
                                  </div>
                                  <h3>Krisumi Corporation</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/l-t-realty.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/l-t-realty-logo.png"
                                          alt="L&amp;T Realty" loading="lazy" />
                                  </div>
                                  <h3>L&amp;T Realty</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/piramal-realty.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/piramal-realty-logo.png"
                                          alt="Piramal Realty" loading="lazy" />
                                  </div>
                                  <h3>Piramal Realty</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/sarvottam-group.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/sarvottam-group-logo.png"
                                          alt="Sarvottam Group" loading="lazy" />
                                  </div>
                                  <h3>Sarvottam Group</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/signature-global.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/signature-global-logo.png"
                                          alt="Signature Global" loading="lazy" />
                                  </div>
                                  <h3>Signature Global</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/tarc-ltd.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/tarc-ltd-logo.png"
                                          alt="Tarc LTD" loading="lazy" />
                                  </div>
                                  <h3>Tarc LTD</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/civitech-developers.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/civitech-developers-logo.png"
                                          alt="Civitech Developers" loading="lazy" />
                                  </div>
                                  <h3>Civitech Developers</h3>
                              </div>
                          </a>
                      </div>
                      <div className="swiper-slide">
                          <a href="/real-estate-developers/rg-group.html">
                              <div className="developer-card">
                                  <div className="developer-image">
                                      <img src="/assets/img/developer-logos/rg-group-logo.png"
                                          alt="RG group" loading="lazy" />
                                  </div>
                                  <h3>RG group</h3>
                              </div>
                          </a>
                      </div>
                  </div>
              </div>
          </div>
      </div>

      {/* Blog Carousel */}
      <div className="blog-carousel">
          <div className="container">
              <p className="fakeTitle">Latest <span className="bg-green">News</span></p>
              <div className="swiper blogSwiper">
                <div className="swiper-wrapper">
                    <div className="swiper-slide">
                        <a href="/blog/real-estate-investment-a-comprehensive-guide-on-real-estate">
                            <div className="blog-card">
                                <div className="blog-header">
                                    <span className="blog-date">30 June 2024</span>
                                    <span className="blog-writer">
                                        Team MoneyTree
                                    </span>
                                </div>
                                <h3 className="blog-title">Real Estate Investment : A Comprehensive Guide on Real Estate</h3>
                                <div className="blog-image">
                                    <img loading="lazy"
                                        src="/blog/assets/real-estate-investment-a-comprehensive-guide-on-real-estate.webp"
                                        alt="Blog Image" />
                                </div>
                                <p className="blog-description">Booming real estate investment market with top developers like M3M, Godrej, Sikka, property investments. Start through diverse Real Estate Industry in India.                                        </p>
                            </div>
                        </a>
                    </div>
                    <div className="swiper-slide">
                        <a href="/blog/property-in-greater-noida.html">
                            <div className="blog-card">
                                <div className="blog-header">
                                    <span className="blog-date">19 July 2025</span>
                                    <span className="blog-writer">
                                        Team MoneyTree
                                    </span>
                                </div>
                                <h3 className="blog-title">Property in Greater Noida | Buy Residential and Commercial Properties</h3>
                                <div className="blog-image">
                                    <img loading="lazy"
                                        src="/blog/assets/property-in-greater-noida-banner.webp"
                                        alt="Blog Image" />
                                </div>
                                <p className="blog-description">Discover the best RERA-approved residential and commercial real estate in Greater Noida, close to Pari Chowk, Knowledge Park, and the Yamuna Expressway.                                        </p>
                            </div>
                        </a>
                    </div>
                    <div className="swiper-slide">
                        <a href="/blog/lease-vs-buy-commercial-real-estate.html">
                            <div className="blog-card">
                                <div className="blog-header">
                                    <span className="blog-date">29 October 2025</span>
                                    <span className="blog-writer">
                                        Team MoneyTree
                                    </span>
                                </div>
                                <h3 className="blog-title">Lease vs Buy Commercial Real Estate Investors</h3>
                                <div className="blog-image">
                                    <img loading="lazy"
                                        src="/blog/assets/lease-vs-buy-commercial-real-estate-banner.webp"
                                        alt="Blog Image" />
                                </div>
                                <p className="blog-description">Make smarter commercial real estate decisions with our detailed lease vs buy analysis. Explore upfront costs, ROI potential, tax advantages, flexibility factors, and strategic investment approaches tailored for Indian businesses and investors seeking optimal property solutions.                                        </p>
                            </div>
                        </a>
                    </div>
                    <div className="swiper-slide">
                        <a href="/blog/affordable-housing-schemes-2025.html">
                            <div className="blog-card">
                                <div className="blog-header">
                                    <span className="blog-date">27 October 2025</span>
                                    <span className="blog-writer">
                                        Team MoneyTree
                                    </span>
                                </div>
                                <h3 className="blog-title">Affordable Housing Schemes in India</h3>
                                <div className="blog-image">
                                    <img loading="lazy"
                                        src="/blog/assets/affordable-housing-schemes-2025-banner.webp"
                                        alt="Blog Image" />
                                </div>
                                <p className="blog-description">Turn your homeownership dream into reality with India&apos;s best affordable housing schemes 2025. Unlock PMAY benefits, CLSS subsidies, state-specific programs, eligibility details, and step-by-step application guidance to secure your ideal home with maximum financial assistance.                                        </p>
                            </div>
                        </a>
                    </div>
                    <div className="swiper-slide">
                        <a href="/blog/real-estate-trends-tier-2-cities.html">
                            <div className="blog-card">
                                <div className="blog-header">
                                    <span className="blog-date">27 October 2025</span>
                                    <span className="blog-writer">
                                        Team MoneyTree
                                    </span>
                                </div>
                                <h3 className="blog-title">Tier-2 Cities Real Estate Trends in 2025</h3>
                                <div className="blog-image">
                                    <img loading="lazy"
                                        src="/blog/assets/real-estate-trends-tier-2-cities-banner.webp"
                                        alt="Blog Image" />
                                </div>
                                <p className="blog-description">Unlock India&apos;s next real estate goldmine with our comprehensive guide to Tier-2 city investments. Explore Surat, Lucknow, Jaipur, Vadodara, and Nagpur—cities delivering exceptional ROI, affordable entry points, and booming infrastructure. Perfect timing for 2025 portfolio diversification.                                        </p>
                            </div>
                        </a>
                    </div>
                    <div className="swiper-slide">
                        <a href="/blog/future-proofing-real-estate-investments.html">
                            <div className="blog-card">
                                <div className="blog-header">
                                    <span className="blog-date">27 October 2025</span>
                                    <span className="blog-writer">
                                        Team MoneyTree
                                    </span>
                                </div>
                                <h3 className="blog-title">Future-Proofing Your Real Estate Investments 2025</h3>
                                <div className="blog-image">
                                    <img loading="lazy"
                                        src="/blog/assets/future-proofing-real-estate-investments-banner.webp"
                                        alt="Blog Image" />
                                </div>
                                <p className="blog-description">Master the art of resilient property investing with our comprehensive 2025 checklist. Discover sustainable development strategies, tech-driven insights, metro corridor opportunities, and proven risk mitigation techniques to build a future-ready portfolio in India&apos;s evolving real estate market.                                        </p>
                            </div>
                        </a>
                    </div>
                </div>
              </div>
          </div>
      </div>

      {/* Website CTA */}
      <div className="website_cta">
          <div className="cta_desktop toggleFormBtn" onClick={() => setShowForm(true)}>
              <img src="/assets/img/desktop_cta.webp" alt="desktop cta image" loading="lazy" />
          </div>
          <a className="cta_mobile" href="tel:+919732300007">
              <img src="/assets/img/mobile_cta.webp" alt="mobile cta image" loading="lazy" />
          </a>
      </div>

        {/* Floating Buttons */}
        <div className="desktop-form-whatsapp-div">
            <button className="slide-in-form-toggle-btn toggleFormBtn" onClick={() => setShowForm(true)}>
                <div className="button-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                        className="lucide lucide-square-pen">
                        <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2-2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
                    </svg>
                </div>
                Contact
            </button>

            <button className="slide-in-form-toggle-btn whatsapp-btn track-button" id="whatsappButton" style={{ position: 'relative' }}>
                <div className="button-icon">
                    <i className="bi bi-whatsapp"></i>
                </div>
                {/* Chat Lights Wrapper */}
                <div className="chat-lights-wrapper" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '70px', height: '70px', pointerEvents: 'none', zIndex: -1 }}>
                    {chatLights.map(light => (
                        <div key={light.id} className={`chat-light ${light.color}`} style={{
                            position: 'absolute', width: '5px', height: '7px', borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                            left: `${light.x}px`, top: `${light.y}px`, transform: `rotate(${light.rotation}deg)`, animation: 'chatGlow 1.2s ease-in-out infinite alternate', animationDelay: `${light.delay}s`
                        }} />
                    ))}
                </div>
                <style>{`
                    .chat-light.red { background: radial-gradient(ellipse at 30% 20%, #ff8a8a, #cc0000 60%); box-shadow: 0 0 8px #ff0000, 0 0 15px #ff000080; }
                    .chat-light.gold { background: radial-gradient(ellipse at 30% 20%, #ffe566, #cc9900 60%); box-shadow: 0 0 8px #ffcc00, 0 0 15px #ffcc0080; }
                    .chat-light.green { background: radial-gradient(ellipse at 30% 20%, #7dff7d, #008800 60%); box-shadow: 0 0 8px #00ff00, 0 0 15px #00ff0080; }
                    .chat-light.blue { background: radial-gradient(ellipse at 30% 20%, #7db8ff, #0044cc 60%); box-shadow: 0 0 8px #0088ff, 0 0 15px #0088ff80; }
                    @keyframes chatGlow { 0% { filter: brightness(0.7); } 100% { filter: brightness(1.3); } }
                `}</style>
            </button>
        </div>

        {/* Slide In Form */}
        {showForm && (
            <>
                <div className="slide-in-form-backdrop" style={{ display: 'block' }}></div>
                <div className="slide-in-form-dialog" style={{ display: 'block' }}>
                    <div className="slide-in-form-heading-wrapper">
                        <img src="/assets/img/christmas-logo.png" alt="Moneytree Realty Logo" loading="lazy" />
                        <div>
                            <p>Connect With Us</p>
                            <p>Grow your Money with MoneyTree Realty</p>
                        </div>
                    </div>
                    <button className="slide-in-form-close-btn" onClick={closeForm}>&times;</button>
                    <form onSubmit={handleFormSubmit}>
                        <div className="slide-in-form-group">
                            <label htmlFor="name">Name:</label>
                            <input type="text" id="name" name="name" placeholder="Your name" required value={formData.name} onChange={handleInputChange} />
                        </div>
                        <div className="slide-in-form-group">
                            <label htmlFor="email">Email:</label>
                            <input type="email" id="email" name="email" placeholder="Please Enter Your Email" value={formData.email} onChange={handleInputChange} />
                        </div>
                        <div className="slide-in-form-group">
                            <label htmlFor="phone">Phone:</label>
                            <input type="tel" id="phone" name="phone" minLength="10" maxLength="10" placeholder="Enter 10 digits" pattern="[0-9]{10}" required value={formData.phone} onChange={handleInputChange} />
                        </div>
                        <div className="slide-in-form-group">
                            <label htmlFor="property_type">Property Type:</label>
                            <select id="property_type" name="property_type" required value={formData.property_type} onChange={handleInputChange}>
                                <option value="">Select Type</option>
                                <option value="STUDIO_APARTMENT">Studio Apartment</option>
                                <option value="TWO_BHK">2 BHK</option>
                                <option value="THREE_BHK">3 BHK</option>
                                <option value="RETAIL_SHOP">Retail Shops</option>
                                <option value="OTHER">Others</option>
                            </select>
                        </div>
                        <div className="slide-in-form-group">
                            <label htmlFor="message">Message:</label>
                            <textarea id="message" name="message" rows="2" placeholder="Description about it" required value={formData.message} onChange={handleInputChange}></textarea>
                        </div>
                        <div className="slide-in-form-group flex-label">
                            <input type="checkbox" id="consentCheckbox" name="consent" checked={formData.consent} onChange={handleInputChange} />
                            <label htmlFor="consentCheckbox">I agree to be contacted by MoneyTree Realty via RCS, SMS, or phone call.</label>
                        </div>
                        <div className="slide-in-form-button-group">
                            <button type="submit" className="slide-in-form-submit-btn" disabled={!formData.consent}>Submit</button>
                        </div>
                    </form>
                </div>
            </>
        )}
        <style>{`
          .website_cta { padding-block: 4rem 1rem; cursor: pointer; }
          .website_cta img { width: 100%; }
          .cta_desktop { display: block; }
          .cta_mobile { display: none; }
          @media (width < 800px) {
              .cta_desktop { display: none; }
              .cta_mobile { display: block; }
          }
        `}</style>
    </div>
  );
};

export default Home;
