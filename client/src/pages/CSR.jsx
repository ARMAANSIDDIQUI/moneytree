import React from 'react';

const CSR = () => {
  return (
    <main>
      <div className="page-top-banner">
        <img src="/assets/img/mt-bg-img3.webp" alt="contact page banner" />

        <div className="page-top-banner-content">
          <h2>
            Corporate Social Responsibility ( CSR )
          </h2>

          <p className="contact-breadcrumbs">
            <a href="/">HOME</a> &gt; CSR
          </p>
        </div>
      </div>

      <div className="shukrana-section">
        <img src="/assets/img/inner-page/aboutmtf.png" alt="" loading="lazy" />
        <h2 style={{ fontSize: '2.5rem' }}>
          Welcome to SHUKRANA!
        </h2>
        <h3 style={{ marginBlock: '6px 1rem' }}>
          <q>Smile and Say SHUKRANA, Your life is better than millions</q> <br />
          <p style={{ textAlign: 'right' }}>-Sachin Arora (Founder of SHUKRANA)</p>
        </h3>
        <p>
          At SHUKRANA, we are dedicated to providing vital support, essential resources, and medical assistance to underprivileged individuals—especially children—who lack access to quality education and basic necessities. Our goal is to enhance their quality of life and empower them to overcome their challenges. <strong>SHUKRANA: Bless More</strong> represents our commitment to elevating this mission, as we extend these blessings to you and all compassionate supporters.
        </p>
        <p>
          This booklet serves as a call to action, encouraging everyone to step forward and nurture those in need. Our aim is not to amass wealth, but to care for one another and create lasting positive change. We feel honored to be a conduit of support, and we pray that our efforts continue to grow. Our hope is that the radiant smiles of those we serve will never fade. Rab Tera SHUKRANA. May we continue to bless more lives.
        </p>
      </div>

      <div className="shukrana-section" style={{ marginTop: 0 }}>
        <h2>Our Vision</h2>

        <div className="shukrana-subsection">
          <div>
            <p>
              Our vision is to create a safer, healthier, and more nurturing environment for those who cannot secure it on their own. By extending our helping hand, we seek to raise living standards—morally, financially, and physically—bridging the gap from hardship to a dignified life. Guided by the principles of “Parhit Saras” and “Vasudhaiv Kutumbkam,” we strive to make a modest yet impactful contribution towards a more humane society.
            </p>
          </div>
          <div>
            <img src="/shukrana-site/6.png" alt="shukrana image" loading="lazy" />
          </div>
        </div>

        <h2>Our Mission </h2>
        <div className="shukrana-subsection">
          <div>
            <img src="/shukrana-site/7.png" alt="shukrana image" loading="lazy" />
          </div>

          <div>
            <p>
              Our mission is to illuminate the darker corners of society by building sustainable opportunities for growth. We work tirelessly to create a world where no one goes hungry, no injury remains untreated, no talent is overlooked, and every soul can find healing.
            </p>
            <p>
              Whether by providing nourishment, skill development, clothing, education, or other essential resources, we believe that fostering a healthy society is the cornerstone of a strong nation. This mission stands as our heartfelt contribution to a robust and progressive Bharat.
            </p>
          </div>
        </div>

        <h2>Photo Gallery</h2>
        <div className="gallery">
          <img src="/shukrana-site/9.jpg" alt="shukrana image" />
          <img src="/shukrana-site/10.jpg" alt="shukrana image" />
          <img src="/shukrana-site/11.jpg" alt="shukrana image" />
        </div>
        <a href="https://www.instagram.com/shukranaofficial/">
          <div className="insta">
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram-icon lucide-instagram">
              <defs>
                <linearGradient id="instaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4f5bd5" />
                  <stop offset="33%" stopColor="#d62976" />
                  <stop offset="75%" stopColor="#fa7e30" />
                  <stop offset="100%" stopColor="#feda75" />
                </linearGradient>
              </defs>
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" stroke="url(#instaGradient)" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="url(#instaGradient)" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" stroke="url(#instaGradient)" />
            </svg>
            <p>@shukranaofficial</p>
          </div>
        </a>

        <h2>Founding Inspiration</h2>
        <p>
          For over a decade, I visited the temple regularly in Noida. One evening, while praying with my wife, I noticed a child approaching me. I inquired his name and, moved by his innocent warmth, took him to a nearby shop where we shared a meal and balloons. That simple act sparked a vision—to nurture his smile and create a better future for others. The very next week, I encountered more children at the temple, and I began providing additional treat meals and heartfelt conversations.
        </p>

        <p>
          Despite the temple’s usual quiet, I found solace in its peace and a deep calling to help. My father always believed in expressing gratitude to God through acts of kindness. Inspired by his legacy, I have continued this work under the banner of SHUKRANA, where the number of smiling children has grown to over 50.
        </p>
        <h2>The SHUKRANA Journey</h2>
        <p>
          In those early days, my dedicated visits to the temple inspired many to join in and extend their own kindness. Colleagues, teammates, and local community members shared their gestures, motivated by the visible impact. Even when I had to be away from the city or the country, my trusted helpers ensured that treat meals reached the temple every Saturday, as the children eagerly awaited our visits.
        </p>
        <p>
          By God’s grace, I was given the opportunity to sustain this mission. Today, SHUKRANA not only continues its regular visits but also offers a dedicated space for children to receive basic education and computer training. We have built new washrooms for girls and boys, overcoming previous challenges, and provide essential supplies, stationery, and meals. Additionally, we extend support for medical treatments and healthcare services to those who cannot afford them.
        </p>

        <q>
          Happiness is a journey, not a destination.
        </q>

        <div className="misc" style={{ marginBlock: '30px' }}>
          <img src="/shukrana-site/5.png" alt="shukrana image" loading="lazy" />
        </div>
      </div>

      <style>{`
        .shukrana-section h2 {
            font-size: 32px;
        }

        .shukrana-section {
            width: 80%;
            margin-inline: auto;
            background: #ffffff;
            padding: 1.5rem 1rem;
            margin-top: 2rem;
            border-radius: 8px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 14px;
            padding-bottom: 1rem;
            position: relative;
            z-index: 2;
            overflow: clip;
        }

        .shukrana-section>img {
            position: absolute;
            z-index: -1;
            height: 100%;
            width: 100%;
            object-fit: contain;
            opacity: 0.3;
        }

        .shukrana-subsection {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 50px;
            align-items: center;
            margin-block: 30px;
        }

        .shukrana-subsection img {
            object-fit: cover;
            box-shadow: 0px 0px 0px 6px white,
                0px 0px 1px 8px rgba(0, 0, 0, 0.45),
                0px 0px 4px 10px rgba(0, 91, 82, 0.45);
            border-radius: 10px;
        }

        .gallery {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 30px;
            margin-block: 30px 50px;
        }

        .gallery img,
        .misc {
            object-fit: cover;
            box-shadow: 0px 0px 0px 6px white,
                0px 0px 1px 8px rgba(0, 0, 0, 0.45),
                0px 0px 4px 10px rgba(0, 91, 82, 0.45);
            border-radius: 10px;
            animation: bounce 1s infinite;
        }

        @keyframes bounce {
            50% { transform: translateY(2px); }
            to { transform: translateY(0px); }
        }

        .shukrana-section q {
            font-weight: 600;
        }

        .insta {
            display: flex;
            gap: 8px;
            align-items: center;
            outline: 1px solid #d62976;
            padding: 4px 6px;
            border-radius: 8px;
            margin-bottom: 4rem;
        }

        .insta p {
            background: linear-gradient(45deg, #feda75, #fa7e30, #fa7e30, #d62976, #d62976, #4f5bd5);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            font-weight: 500;
            letter-spacing: 2px;
            font-size: 18px;
            margin: 0;
        }

        @media (width < 700px) {
            .shukrana-section { width: 100%; }
            .shukrana-section h2 { text-align: center; }
            .gallery { grid-template-columns: repeat(1, 1fr); }
            .shukrana-subsection { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
};

export default CSR;