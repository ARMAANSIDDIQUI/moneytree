import React from 'react';

const Contact = () => {
  const youtubeLink = "https://www.youtube.com/@Moneytreerealtyofficial";

  return (
    <main>
      <div className="heading">
        <h2 className="heading-title">
          Contact Us
        </h2>
        <p className="heading-text">
          Any question or remarks? Just write us a message!
        </p>
      </div>

      <div className="contact-form-wrapper">
        <div className="contact-left">
          <div>
            <h3 className="contact-left-heading">
              Contact Information
            </h3>
            <p className="contact-left-text">
              We're here to turn your inquiries into opportunities and your questions into solutions.
            </p>
          </div>
          <div className="contact-left-item">
            <div className="contact-left-icon">
              <img src="/assets/img/icons/call-icon.svg" alt="call icon svg" />
            </div>
            <span>
              +91 97323 00007
            </span>
          </div>

          <div className="contact-left-item">
            <div className="contact-left-icon">
              <img src="/assets/img/icons/mail-icon.svg" alt="mail icon svg" />
            </div>
            <span>
              customercare@moneytreerealty.com
            </span>
          </div>
          <div className="contact-left-item">
            <div className="contact-left-icon">
              <img src="/assets/img/icons/location-pin-icon.svg" alt="location pin icon svg" />
            </div>

            <div className="contact-page-address">
              <address>
                <span className="contact-page-address-heading">Head Office</span>
                <div>
                  Floor No-2, Tower B, Tapasya Corp Heights, <br />
                  Subarea, Sector 126, Noida, <br />
                  Uttar Pradesh - 201303
                </div>
              </address>
              <details className="branch-dropdown">
                <summary className="contact-page-address-heading">Gurugram Branch</summary>
                <address className="branch-details">
                  11th Floor, JMD MEGAPOLIS, 1142-45,<br />
                  Sector 48, Gurugram,<br />
                  Haryana – 122018
                </address>
              </details>

              <details className="branch-dropdown">
                <summary className="contact-page-address-heading">Mumbai Branch</summary>
                <address className="branch-details">
                  303, 3rd Floor, B Wing, <br />
                  Kanakia Wall Street, <br />
                  Andheri East, Mumbai <br />
                  Maharastra - 400059
                </address>
              </details>

              <details className="branch-dropdown">
                <summary className="contact-page-address-heading">Lucknow Branch</summary>
                <address className="branch-details">
                  5th Floor, Unit No. 501(A) Cyber Heights,<br />
                  Vibhuti Khand, Gomti Nagar, Lucknow<br />
                  Uttar Pradesh – 226010
                </address>
              </details>

              <details className="branch-dropdown">
                <summary className="contact-page-address-heading">Ghaziabad/Sector 63 Branch</summary>
                <address className="branch-details">
                  B-44 Ground Floor, Opposite Fortis Hospital,<br />
                  Sector-63, Noida<br />
                  Uttar Pradesh – 201303
                </address>
              </details>
              <details className="branch-dropdown">
                <summary className="contact-page-address-heading">Pune Branch</summary>
                <address className="branch-details">
                  4th Floor, ALTUS, <br />
                  Balewadi, Laxman Nagar,<br />
                  Baner, Pune, <br />
                  Maharashtra - 411045
                </address>
              </details>
            </div>
          </div>

          <div className="contact-social-icons">
            <a href="https://www.facebook.com/moneytreerealty/" className="contact-social-icon" target="_blank" rel="noreferrer">
              <svg width="24" height="24" viewBox="0 0 9 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.84176 8.46873C2.78731 8.46873 1.6451 8.46911 1.11829 8.46855C0.847088 8.46836 0.750328 8.36298 0.750328 8.06786C0.749982 7.3098 0.749808 6.55174 0.750328 5.79367C0.750502 5.5023 0.852811 5.39111 1.12055 5.39092C1.64735 5.39055 2.78333 5.39074 2.84176 5.39074C2.84176 5.3388 2.84159 4.24436 2.84176 3.74036C2.84211 2.99524 2.96505 2.28199 3.31516 1.62893C3.67359 0.96049 4.19519 0.502615 4.86366 0.237865C5.2918 0.0681781 5.73624 0.000490696 6.19056 0.000115696C6.75898 -0.000259303 7.3274 0.000303191 7.89599 0.00142819C8.14032 0.00180319 8.2487 0.118616 8.24922 0.384678C8.25026 1.09774 8.25026 1.8108 8.24922 2.52368C8.24887 2.79255 8.145 2.90055 7.89513 2.90355C7.42919 2.90899 6.9629 2.90561 6.49748 2.92586C6.02738 2.92586 5.78011 3.17411 5.78011 3.70024C5.76884 4.25674 5.77543 4.8138 5.77543 5.39055C5.81947 5.39055 7.15729 5.39036 7.78259 5.39055C8.06662 5.39055 8.16373 5.49611 8.16373 5.80492C8.16373 6.55886 8.16356 7.31298 8.16304 8.06692C8.16286 8.37123 8.07165 8.46836 7.78588 8.46855C7.16058 8.46892 5.82797 8.46873 5.7697 8.46873V14.5709C5.7697 14.8962 5.67502 14.9999 5.37816 14.9999C4.65436 14.9999 3.9304 15.0001 3.20661 14.9999C2.94425 14.9999 2.84194 14.8897 2.84194 14.606C2.84176 12.6187 2.84176 8.53848 2.84176 8.46873Z" fill="inherit" />
              </svg>
            </a>
            <a href="https://x.com/MoneytreeRSPL" className="contact-social-icon" target="_blank" rel="noreferrer">
              <svg width="24" height="24" viewBox="0 0 15 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 1.42545C14.4484 1.65977 13.8481 1.82841 13.2298 1.89409C13.8717 1.51853 14.3525 0.925213 14.5818 0.225451C13.9794 0.578331 13.3195 0.825776 12.6313 0.956811C12.3437 0.654018 11.9958 0.4128 11.6094 0.248186C11.2229 0.0835725 10.8062 -0.000908491 10.3852 7.36757e-06C8.68165 7.36757e-06 7.31162 1.35977 7.31162 3.02841C7.31162 3.26273 7.34046 3.49705 7.38733 3.72249C4.83656 3.59113 2.56159 2.39113 1.04915 0.553853C0.77357 1.01737 0.629156 1.54514 0.630934 2.08225C0.630934 3.13314 1.17354 4.05977 2.00096 4.60474C1.51335 4.58583 1.03715 4.45385 0.611104 4.21953V4.25681C0.611104 5.72841 1.66747 6.94793 3.07535 7.22841C2.81101 7.29602 2.53907 7.33061 2.26595 7.33136C2.06586 7.33136 1.87658 7.31184 1.68549 7.28521C2.07487 8.48521 3.20875 9.35681 4.55895 9.38521C3.50258 10.2 2.17943 10.6793 0.742699 10.6793C0.484918 10.6793 0.246966 10.6704 0 10.642C1.36282 11.503 2.97981 12 4.72119 12C10.3744 12 13.4677 7.38817 13.4677 3.38521C13.4677 3.25385 13.4677 3.12249 13.4587 2.99113C14.0572 2.55977 14.5818 2.02545 15 1.42545Z" fill="inherit" />
              </svg>
            </a>
            <a href="https://www.instagram.com/moneytreerealtyofficial/" className="contact-social-icon" target="_blank" rel="noreferrer">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a href={youtubeLink} className="contact-social-icon" target="_blank" rel="noreferrer">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3z" />
              </svg>
            </a>
          </div>

          <div className="contact-mockup-circle-big"></div>
          <div className="contact-mockup-circle-small"></div>
        </div>

        <div className="contact-right">
          <form className="contact-page-form" action="#" method="post">
            <div className="field-grid">
              <div className="contact-page-form-field">
                <label htmlFor="first_name">First Name</label>
                <input name="first_name" type="text" />
              </div>
              <div className="contact-page-form-field">
                <label htmlFor="last_name">Last Name</label>
                <input name="last_name" type="text" />
              </div>
              <div className="contact-page-form-field">
                <label htmlFor="email">Email</label>
                <input name="email" type="text" />
              </div>
              <div className="contact-page-form-field">
                <label htmlFor="phone_number">Phone Number</label>
                <input name="phone_number" type="text" />
              </div>
            </div>

            <p className="contact-right-heading">Select Subject?</p>

            <div className="radio-button-wrapper">
              <label className="contact-radio-button">
                <input type="radio" name="choice" value="General Enquiry" />
                General Enquiry
              </label>
              <label className="contact-radio-button">
                <input type="radio" name="choice" value="Business Enquiry" />
                Business Enquiry
              </label>
              <label className="contact-radio-button">
                <input type="radio" name="choice" value="Career" />
                Career
              </label>
              <label className="contact-radio-button">
                <input type="radio" name="choice" value="Other" />
                Other
              </label>
            </div>

            <div className="contact-page-form-field">
              <label htmlFor="message">Message</label>
              <input name="message" type="text" placeholder=" Write your message ..." />
            </div>

            <div>
              <button className="contact-page-form-submit-button" type="submit">Send Message</button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
};

export default Contact;
