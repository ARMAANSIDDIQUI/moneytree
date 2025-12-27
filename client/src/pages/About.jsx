import React from 'react';

const About = () => {
  return (
    <main style={{ marginBottom: 0 }}>
      <div className="top-banner-image"></div>
      
      <div className="content-box">
        <div className="logo-box">
          <img src="/assets/img/logo-tree.png" alt="MoneyTree Realty Logo" />
        </div>

        <div className="heading-box">
          <h1>
            Get To Know About <span className="golden-gradient-text">MoneyTree Realty</span> <br />
            <span className="golden-gradient-text">BEST REAL ESTATE CONSULTANT IN DELHI/NCR</span>
          </h1>
        </div>
        
        <p><strong className="bold-text">Mr. Sachin Arora, CEO & Founder</strong>, often remarked as the brand trust
          in the Indian Real Estate Market with an experience spanning across more than 15 years, led its
          foundation to make real estate experience easier and accessible. The MoneyTree Realty Services
          Limited (RERA Reg.) brings together a group of energised real estate consultant offering a diverse
          catalogue.</p>

        <p>Under the leadership of our founder, we have managed to establish ourselves as the <strong
            className="bold-text">Best Real Estate Consultant In Delhi/NCR</strong> by creating history in Sales
          Number and raising the bar with Customer Satisfaction Ratio in residential property as well as
          commercial property.</p>

        <p>Comprising over 500 highly trained real estate consultant, We deal with leading real estate giants
          like <strong className="bold-text">Tata, Godrej, DLF, Elan, M3M, Paras Buildtech, Experion</strong>, and
          many more and manage a portfolio of all kinds of commercial and residential properties that include
          apartments, flats, villas, plots, duplexes, penthouses, farmhouses, commercial shops, offices,
          showrooms, plazas, malls, and more with a present client base of <strong className="bold-text">25,000+
            happy investors </strong> till date making MoneyTree Realty Best Real Estate Consultant In
          Delhi/NCR.</p>
      </div>

      <div className="green-gradient-bg founder-box">
        <div className="founder-box-container">
          <h2 className="golden-text founder-box-heading">
            About Our Founder
          </h2>
          <div className="founder-image-box">
            <div className="founder-image-box-img">
              <img src="/assets/img/sachin-sir-pic-4.webp" alt="Sachin Arora Founder of MoneyTree Realty" />
            </div>
            <div className="golden-gradient-text founder-text-box-text">
              <h3>Mr. Sachin Arora</h3>
              <q>I BELIEVE, FROM LEARNING TOGETHER TO GROWING TOGETHER, I WANT EVERYONE TO PROSPER WITH ME
                AND BUILD MILESTONES.</q>
            </div>
          </div>

          <div className="founder-text-box">
            <p><strong className="bold-text">Mr. Sachin Arora</strong> is an entrepreneur, author, mentor,
              realtor, public speaker, and career coach. With over 15 years of experience in the real
              estate market, he manages his dream venture 'MoneyTree Realty Services Limited', which has
              more than 500 professionals, all part of his extended family.</p>

            <p>He ventured into the real estate industry as a joint-level associate in 2010 after completing
              an MBA at JIMS and qualifying for the CA-Intermediate. Throughout his career, he has worked
              with hundreds of professionals in the real estate market from different parts of the country
              and overseas, including both small and large enterprises. With an innate passion to achieve
              greater heights in life, he worked his way to become the most sought-after player in the
              real estate market and established himself as an icon.</p>

            <p>With the mindset of 'give more than you take', he is on track to educate and inspire young
              enthusiasts like himself to achieve greater heights. He trains and provides his valuable
              insights to more than 500 real estate professionals on a daily basis. Taking it a step
              further, he published a book titled 'Thank Me Later', a career guide that contains his 15
              years of experience for people interested in pursuing a career in real estate as well as in
              the corporate world. With over 10,000 copies sold, the book narrates a story that connects
              with every sales professional coming from a small town to ace their career and inspires them
              to overcome every challenge to become a stronger version of themselves.</p>

            <p>Taking time out from his busy schedule, he loves to read books about business and takes
              immense enjoyment in writing about his experience as a real estate professional.</p>
          </div>
        </div>
      </div>

      <div className="why-choose-section">
        <h2>Why Only MoneyTree Realty?</h2>
        <div className="card-wrapper">
          <div className="choose-card">
            <div className="image-wrapper">
              <img src="/assets/img/home1/icon/trust.svg" alt="Guarantee" />
            </div>
            <p className="title">Why Trust MoneyTree Realty</p>
            <p className="description">MoneyTree Realty is the Best Real Estate Consultant in Delhi/NCR with a
              record number of sales, sustaining quality service with the help of our dedicated property
              consultants.</p>
          </div>
          <div className="choose-card">
            <div className="image-wrapper">
              <img src="/assets/img/home1/icon/customer.svg" alt="Customer Oriented" />
            </div>
            <p className="title">Customer Oriented</p>
            <p className="description">Our client-centric approach ensures properties tailored to your unique
              style, budget, and preferences, making us the best real estate consultant in Delhi/NCR.</p>
          </div>

          <div className="choose-card">
            <div className="image-wrapper">
              <img src="/assets/img/home1/icon/tech.svg" alt="Tech Enabled" />
            </div>
            <p className="title">Tech Enabled</p>
            <p className="description">Discover your dream property with listings matching your lifestyle and
              budget, guided by the Best Real Estate Consultant in Delhi/NCR.</p>
          </div>
        </div>
      </div>

      <style>{`
        :root {
            --green-gradient: linear-gradient(to top, #00100F, #005B52);
        }

        .green-gradient-bg {
            background: var(--green-gradient);
        }

        .golden-gradient-text {
            background: linear-gradient(90deg,
                    #c59346 0%,
                    #e6ca84 40%,
                    #c38f42 70%,
                    #d2a363 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            text-fill-color: transparent;

        }

        .bold-text {
            color: inherit;
            font-weight: 700;
        }

        .top-banner-image {
            background-image: linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.2)), url('/assets/img/top-banner-image-1.webp');
            background-size: cover;
            background-position: right;
            background-repeat: no-repeat;
            height: 239px;
            position: relative;

        }

        .content-box {
            margin-inline: auto;
            max-width: 1200px;
            width: 90%;
            padding: 2rem 4rem;
            color: #fff;
            text-align: center;
            transform: translateY(-6em);
            border-radius: 8px;
            background: var(--green-gradient);
        }

        .content-box p {
            margin-block: 14px;
            font-size: 16px;
            padding-inline: 1rem;
        }

        .heading-box {
            color: #fff;
            padding-block: 2.2rem;
        }

        h1 {
            color: inherit;
            font-size: 26px;
            font-weight: 600;
            line-height: 1.9;
        }

        .logo-box {
            position: absolute;
            top: 53%;
            left: 50%;
            transform: translate(-50%, -50%);
            z-index: -1;
            opacity: 22%;
        }

        .founder-box {
            color: #fff;
            text-align: center;
            padding: 4rem
        }

        .founder-box-container {
            display: grid;
            grid-template-columns: 1fr 3fr;
            justify-content: center;
            /* align-items: center; */
            gap: 0 2rem;
        }

        .founder-image-box {
            grid-column: 1;
            grid-row: 1 / 3;
        }

        .founder-box-heading {
            grid-column: 2;
            grid-row: 1;
            text-align: center;
            font-size: 38px;
            margin-block-end: 0;
            color: #C59346;
        }

        .founder-text-box {
            grid-column: 2;
            grid-row: 2;
            text-align: left;
        }

        .founder-text-box p {
            margin-block: 1em;

        }


        .founder-image-box-img {
            border: 8px solid;
            border-image: linear-gradient(90deg, #C59346 0%, #E6CA84 40%, #C38F42 70%, #D2A363 100%) 1;
            margin-bottom: 2rem;
            width: 341px;
            aspect-ratio: 4/5;
            margin-inline: auto;
        }

        .founder-image-box-img img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .founder-text-box-text {
            font-size: 18px;
            font-weight: 600;
            text-transform: uppercase;
            padding-inline: 12px;
            text-align: center;
        }

        .founder-text-box-text h3 {
            font-size: 20px;
            margin-bottom: 1rem;
        }

        /* .founder-box-heading {
            font-size: 26px;
            margin-block-end: 2rem;
        } */

        .why-choose-section {

            padding-block: 18rem;
        }

        main {
            margin-bottom: 0;
        }

        @media (width < 800px) {
            .heading-box {
                padding: 0;
            }

            .heading-box h1 {
                font-size: 18px;
                line-height: 1.5;
            }

            .founder-box-container {
                display: flex;
                flex-direction: column;
                gap: 2rem;

            }

            .founder-box-heading {
                text-align: center;
                order: -1;
            }

            .founder-image-box-img {
                margin-inline: auto;
            }
        }
      `}</style>
    </main>
  );
};

export default About;
