import React from 'react';

const Terms = () => {
  return (
    <main>
      <style>{`
        main {
            width: 95%;
            margin-inline: auto;
        }

        body {
            line-height: 1.7;
            counter-reset: section;
        }

        /* Main title styling; not numbered */
        main h1 {
            font-size: 2em;
            margin-bottom: 10px;
            border-bottom: 2px solid #ccc;
            padding-block: 30px;
            color: #222;
        }

        /* Spacing & numbering for H2 headings => 1, 2, 3... */
        main h2 {
            margin: 0;
            padding: 10px;
            color: black;
            font-size: 24px;
            counter-increment: section;
            counter-reset: subsection;
            /* Reset sub-sections inside each new h2 */
        }

        main h2::before {
            content: counter(section) ". ";
            font-weight: 600;
            font-size: 24px;
            margin-right: 5px;
            color: black;
        }

        /* Spacing & numbering for H3 headings => 1.1, 1.2... */
        main h3 {
            margin: 0;
            padding: 0;
            font-size: 20px;
            counter-increment: subsection;
            counter-reset: subsubsection;
            padding-left: 20px;
            /* Reset sub-subsections inside each new h3 */
        }

        main h3::before {
            content: counter(section) "." counter(subsection) " ";
            font-weight: bold;
            margin-right: 5px;
            color: black;
        }

        /* Spacing & numbering for H4 headings => 1.1.1, 1.1.2... */
        main h4 {
            padding-left: 40px;
            counter-increment: subsubsection;
        }

        main h4::before {
            content: counter(section) "." counter(subsection) "." counter(subsubsection) " ";
            font-weight: bold;
            margin-right: 5px;
            color: #444;
        }

        .last-level {
            list-style: none;
            /* Remove default bullets/numbers */
            margin: 10px 0 0px 40px;
            padding: 0;
            counter-reset: listItem;
        }

        .last-level li {
            margin: 6px 0;
            counter-increment: listItem;
            position: relative;
            padding-left: 50px;
            /* Space for the generated number */
        }

        .last-level li::before {
            content: counter(section) "." counter(subsection) "." counter(listItem) " ";
            position: absolute;
            left: 0%;
            font-weight: bold;
        }

        /* Contact info section styling */
        .contact-info {
            margin-top: 30px;
            padding-top: 10px;
            border-top: 2px solid #ccc;
        }

        .contact-info p {
            margin: 5px 0;
        }

        @media (width < 1000px) {
            main {
                width: 100%;
                padding-inline: 6px;
            }

            .last-level {
                margin: 10px 0 0px 20px;
            }
        }
      `}</style>

      <h1>Terms &amp; Conditions</h1>

      <section>
        <h2>Introduction</h2>
        <p>
          These Terms &amp; Conditions (<b>“Terms”</b>) govern the use of our website and mobile application (<b>“Platform”</b>) by users (<b>“You”</b> / <b>“User”</b>). By accessing our website and using our services, you agree to be bound by these Terms.
        </p>
      </section>

      <section>
        <h2>Interpretation &amp; Definitions</h2>
        <h3>Interpretation</h3>
        <p>
          References to “you,” “your,” or “user” shall include individuals and legal entities using the Platform. Headings are for convenience only and do not affect interpretation. Words importing the singular shall include the plural and vice versa.
        </p>

        <h3>Definitions</h3>

        <ul class="last-level">
          <li><strong>Account</strong> Refers to the personal account created by the User on the Platform.</li>
          <li><strong>Application</strong> Refers to Moneytree realty mobile application.</li>
          <li><strong>Company</strong> (referred to as either <b>"the Company"</b>, <b>"We"</b>, <b>"Us"</b> or <b>"Our"</b> in this Agreement) refers to Moneytree Realty Services Limited.</li>
          <li><strong>Content</strong> Includes text, images, videos, and other materials available on Our Platform.</li>
          <li><strong>Device</strong> Refers to any device that can be used to access Our Platform such as a computer, smartphones or any other electronic gadget.</li>
          <li><strong>Personal Data</strong> Is any information that relates to an identified or identifiable individual.</li>
          <li><strong>Platform</strong> Refers to our website and mobile application providing real estate consultancy services.</li>
          <li><strong>Services</strong> As defined in the Services section below.</li>
          <li><strong>Usage Data</strong> Refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself (for example, the duration of a page visit).</li>
          <li><strong>User</strong> Refers to any person who accesses or uses the Platform.</li>
        </ul>
      </section>

      <section>
        <h2>Services</h2>
        <p>
          <h3 style={{ display: 'inline' }}>“Services”</h3> shall mean and include all real estate consultancy related services provided by the Company through Our Platform. Our Services include but are not limited to:
        </p>
        <ul class="last-level">
          <li><strong>Property Advisory - </strong> Providing expert guidance on buying, selling, leasing, and investing in residential, commercial, and industrial properties.</li>
          <li><strong>Property Listing &amp; Marketing - </strong> Facilitating property owners, developers, and promoters to list properties for sale, lease, or rent on the Platform, along with offering promotional and marketing support.</li>
          <li><strong>Transaction Assistance - </strong> Assisting clients with property negotiations, due diligence, title verification, agreement drafting, and legal compliance for real estate transactions.</li>
          <li><strong>Market Analysis &amp; Valuation - </strong> Offering data-driven insights, market trends, and property valuation reports to help users make informed decisions.</li>
          <li><strong>Consultation - </strong> Advising investors on real estate investment strategies, risk assessment, and portfolio management.</li>
          <li><strong>Financing &amp; Loan Assistance - </strong> Connecting users with banks, financial institutions, and mortgage advisors for property financing solutions.</li>
          <li>
            The Company reserves the right to add, modify, or discontinue any Service at its sole discretion without prior notice.
          </li>
        </ul>
      </section>

      <section>
        <h2>Eligibility</h2>
        <p>
          <h3 style={{ display: 'inline' }}></h3>
          You must be at least 18 years old to use our Platform. By accessing or using our Services on our Platform, you represent and warrant that you are legally competent to enter into a binding contract under the laws of India.
        </p>
      </section>

      <section>
        <h2>User Obligations</h2>
        <p>By accessing or using our Platform, Users agree to comply with the following obligations:</p>

        <h3>Security &amp; Integrity</h3>
        <ul class="last-level">
          <li>You shall not attempt to breach, interfere with, or compromise the security, authentication mechanisms, or integrity of the Platform.</li>
          <li>You shall not introduce viruses, malware, or any other malicious software intended to disrupt or harm the Platform.</li>
        </ul>

        <h3>Prohibited Automated Access</h3>
        <ul class="last-level">
          <li>You shall not use automated tools such as bots, crawlers, spiders, or scraping software to access, extract, or collect data from the Platform.</li>
        </ul>

        <h3>Intellectual Property Compliance</h3>
        <ul class="last-level">
          <li>You shall not copy, modify, remove, alter, or tamper with any copyright, trademark, watermark, or other intellectual property notices contained in materials available on the Platform.</li>
          <li>You shall not reproduce, distribute, modify, or display any content from the Platform unless expressly permitted.</li>
        </ul>

        <h3>No Unauthorized Commercial Use</h3>
        <ul class="last-level">
          <li>You shall not resell, distribute, or commercially exploit any data, content, or services obtained from the Platform to third parties.</li>
          <li>You shall not list, advertise, or promote properties on behalf of third parties without authorization.</li>
        </ul>

        <h3>Fair Usage &amp; Performance Protection</h3>
        <ul class="last-level">
          <li>You shall not use the Platform in any manner that could overload, disrupt, or impair its performance, availability, or functionality.</li>
          <li>You shall not engage in any activity that may interfere with other users' access to or use of the Platform.</li>
        </ul>

        <h3>Legal Compliance</h3>
        <ul class="last-level">
          <li>You shall use the Platform strictly in compliance with the laws of India and these Terms and Our Privacy Policy.</li>
          <li>You shall not engage in fraudulent, deceptive, or unlawful activities through the Platform.</li>
        </ul>

        <h3>Authorized Access Only</h3>
        <ul class="last-level">
          <li>You shall not access any data, account, or server on the Platform that you are not authorized to access.</li>
          <li>You shall not attempt to gain unauthorized access to any part of the Platform, its databases, or systems.</li>
          <li>
            Failure to adhere to these obligations may result in suspension, termination of access, legal action, or any other remedial measures as deemed appropriate by the Company.
          </li>
        </ul>
      </section>

      <section>
        <h2>Limitation of Liability</h2>
        <p>
          <h3 style={{ display: 'inline' }}></h3>
          We shall not be liable for any losses, damages, or claims arising from the use of our Services, including but not limited to inaccuracies in property details, third-party actions, or technical failures unless there’s a written contract to the contrary.
        </p>
      </section>

      <section>
        <h2>Third-Party Links</h2>
        <p>
          <h3 style={{ display: 'inline' }}></h3>
          Our Platform may contain property listings containing links to third-party websites. We do not endorse or assume responsibility for their content, policies, or services.
        </p>
      </section>

      <section>
        <h2>Account Registration</h2>
        <p>
          <h3 style={{ display: 'inline' }}></h3>
          To access certain features of our Platform, you may be required to create an account. You agree to provide accurate, complete, and up-to-date information during registration.
        </p>
        <p>
          <h3 style={{ display: 'inline' }}></h3>
          We reserve the right to suspend or terminate accounts at our sole discretion if any information provided is false, misleading, or violates user obligations or these Terms.
        </p>
      </section>

      <section>
        <h2>Privacy &amp; Data Protection</h2>
        <p>
          <h3 style={{ display: 'inline' }}></h3>
          Your use of the Platform is subject to our <a href="/privacy-policy">Privacy Policy</a>, which governs data collection, use, and protection.
        </p>
      </section>

      <section>
        <h2>Amendments</h2>
        <p>
          We reserve the right to update or modify these Terms at any time. Continued use of the Platform after such modifications constitutes acceptance of the revised Terms.
        </p>
      </section>

      <section class="contact-info">
        <p><b><i>For any queries, contact us at:</i></b></p>
        <p>
          <address>
            Floor No-2, Tower B, Tapasya Corp Heights,<br />
            Subarea, Sector 126, Noida,<br />
            Uttar Pradesh, India- 201303<br />
          </address>
          Phone : <a href="tel:+919732300007">+91-9732300007</a> <br />
          Email : <a href="mailto:customercare@moneytreerealty.com">customercare@moneytreerealty.com</a>
        </p>
      </section>
    </main>
  );
};

export default Terms;