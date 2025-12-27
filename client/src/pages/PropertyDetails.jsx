import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const PropertyDetails = () => {
  const { slug } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data lookup
    const mockProperties = [
      {
        id: 1,
        title: "M3M Jewel Crest",
        slug: "m3m-jewel-crest-sector-97-noida",
        type: "Residential",
        builder: "M3M India Pvt. Ltd.",
        price: "₹6 Cr onwards*",
        location: "Sector 97, Noida - 201303",
        image: "/assets/img/projectdetails/m3mjewelcrest1.webp",
        description: "Experience luxury living at its finest with M3M Jewel Crest. A premium residential project located in the heart of Noida.",
        amenities: ["Swimming Pool", "Gym", "Clubhouse", "24/7 Security", "Power Backup"]
      },
      {
        id: 2,
        title: "Life Republic Aros",
        slug: "kolte-patil-life-republic-aros",
        type: "Residential",
        builder: "Kolte Patil Developers",
        price: "On Request*",
        location: "Hinjewadi, Pune - 411057",
        image: "/assets/img/projectdetails/koltepatilaros1.webp",
        description: "Life Republic Aros offers a blend of modern architecture and natural beauty in Pune's IT hub.",
        amenities: ["Park", "Jogging Track", "Kids Play Area", "Community Hall"]
      },
      {
        id: 3,
        title: "SVG Town Square",
        slug: "svg-town-square-greater-noida",
        type: "Commercial",
        builder: "SVG Group",
        price: "₹30 Lakhs onwards*",
        location: "Alpha 2, Greater Noida - 201310",
        image: "/assets/img/projectdetails/svgtownsquare1.webp",
        description: "A prime commercial destination for your business needs in Greater Noida.",
        amenities: ["Food Court", "Multiplex", "Office Spaces", "High Speed Elevators"]
      },
      {
        id: 4,
        title: "Tulip Monsella",
        slug: "tulip-monsella-sector-53-gurgaon",
        type: "Residential",
        builder: "Tulip Infratech Pvt. Ltd.",
        price: "Rs. 8.2 Cr+*",
        location: "Sector 53, Gurugram - 122002",
        image: "/assets/img/projectdetails/tulipmonsella1.webp",
        description: "Tulip Monsella redefines skyline living in Gurgaon with state-of-the-art amenities.",
        amenities: ["Sky Walk", "Infinity Pool", "Smart Home Automation", "Concierge Service"]
      },
      {
        id: 5,
        title: "Elan Miracle",
        slug: "elan-miracle-sector-84-gurgaon",
        type: "Mixed Use Property",
        builder: "Elan Group",
        price: "On Request*",
        location: "Sector 84, Gurugram - 122004",
        image: "/assets/img/projectdetails/elanmiracle1.webp",
        description: "Elan Miracle is a unique mixed-use development combining retail, office, and entertainment.",
        amenities: ["Retail Shops", "PVR Cinemas", "Food Court", "Serviced Apartments"]
      },
      {
        id: 6,
        title: "Trehan Iris Broadway",
        slug: "trehan-iris-broadway-greno-west",
        type: "Commercial",
        builder: "Trehan IRIS",
        price: "On Request*",
        location: "Ecotech 12, Greater Noida - 201306",
        image: "/assets/img/projectdetails/trehanirisbroadway1.webp",
        description: "An iconic retail destination in Greater Noida West.",
        amenities: ["Anchor Stores", "Vanilla Stores", "F&B Outlets", "Entertainment Zone"]
      },
      {
        id: 7,
        title: "Godrej Zenith",
        slug: "godrej-zenith",
        type: "Residential",
        builder: "Godrej Properties",
        price: "₹1.45 Cr onwards*",
        location: "Sector 89, Gurugram",
        image: "/assets/img/projectdetails/godrejzenith1.webp",
        description: "Holistic wellness homes by Godrej Properties.",
        amenities: ["Meditation Zone", "Organic Garden", "Sports Arena", "Wellness Club"]
      }
    ];

    const foundProperty = mockProperties.find(p => p.slug === slug);
    setProperty(foundProperty);
    setLoading(false);
  }, [slug]);

  if (loading) return <div style={{padding: '100px', textAlign: 'center'}}>Loading...</div>;
  if (!property) return <div style={{padding: '100px', textAlign: 'center'}}><h2>Property Not Found</h2><Link to="/">Back to Home</Link></div>;

  return (
    <div className="property-details-page" style={{ padding: '100px 0 60px' }}>
      {/* Banner */}
      <div style={{ 
        width: '100%', 
        height: '400px', 
        backgroundImage: `url(${property.image})`, 
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        position: 'relative'
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <h1 style={{ color: 'white', fontSize: '3rem', textAlign: 'center', padding: '0 20px' }}>{property.title}</h1>
        </div>
      </div>

      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' }}>
          
          {/* Main Content */}
          <div className="details-content">
            <div style={{ marginBottom: '30px' }}>
              <span style={{ 
                backgroundColor: '#e0f7fa', 
                color: '#00695c', 
                padding: '6px 16px', 
                borderRadius: '20px', 
                fontSize: '0.9rem', 
                fontWeight: '600' 
              }}>
                {property.type}
              </span>
              <h2 style={{ marginTop: '15px', color: '#232323' }}>{property.title}</h2>
              <p style={{ fontSize: '1.1rem', color: '#666', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                {property.location}
              </p>
            </div>

            <div style={{ marginBottom: '40px' }}>
              <h3 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px', marginBottom: '20px' }}>Overview</h3>
              <p style={{ lineHeight: '1.6', color: '#444' }}>{property.description}</p>
            </div>

            <div style={{ marginBottom: '40px' }}>
              <h3 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px', marginBottom: '20px' }}>Amenities</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '15px' }}>
                {property.amenities && property.amenities.map((amenity, index) => (
                  <div key={index} style={{ 
                    padding: '10px', 
                    background: '#f5f5f5', 
                    borderRadius: '8px', 
                    textAlign: 'center',
                    fontSize: '0.9rem',
                    fontWeight: '500'
                  }}>
                    {amenity}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="details-sidebar">
            <div style={{ 
              padding: '30px', 
              background: '#fff', 
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)', 
              borderRadius: '12px', 
              position: 'sticky', 
              top: '120px' 
            }}>
              <div style={{ marginBottom: '20px', textAlign: 'center' }}>
                <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '5px' }}>Starting Price</p>
                <h3 style={{ color: '#005b52', fontSize: '2rem' }}>{property.price}</h3>
              </div>
              
              <button style={{ 
                width: '100%', 
                padding: '15px', 
                background: '#005b52', 
                color: 'white', 
                border: 'none', 
                borderRadius: '8px', 
                fontSize: '1.1rem', 
                fontWeight: 'bold', 
                cursor: 'pointer',
                marginBottom: '15px'
              }}>
                Request Call Back
              </button>
              
              <button style={{ 
                width: '100%', 
                padding: '15px', 
                background: '#25D366', 
                color: 'white', 
                border: 'none', 
                borderRadius: '8px', 
                fontSize: '1.1rem', 
                fontWeight: 'bold', 
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'
              }}>
                <i className="bi bi-whatsapp"></i> WhatsApp
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
