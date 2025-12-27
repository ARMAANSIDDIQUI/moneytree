import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import PropertyCard from '../components/PropertyCard';

const Home = () => {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    // Mock data - simulating API response
    const mockProperties = [
      {
        id: 1,
        title: "M3M Jewel Crest",
        slug: "m3m-jewel-crest-sector-97-noida",
        type: "Residential",
        builder: "M3M India Pvt. Ltd.",
        price: "₹6 Cr onwards*",
        location: "Sector 97, Noida - 201303",
        image: "/assets/img/projectdetails/m3mjewelcrest1.webp"
      },
      {
        id: 2,
        title: "Life Republic Aros",
        slug: "kolte-patil-life-republic-aros",
        type: "Residential",
        builder: "Kolte Patil Developers",
        price: "On Request*",
        location: "Hinjewadi, Pune - 411057",
        image: "/assets/img/projectdetails/koltepatilaros1.webp"
      },
      {
        id: 3,
        title: "SVG Town Square",
        slug: "svg-town-square-greater-noida",
        type: "Commercial",
        builder: "SVG Group",
        price: "₹30 Lakhs onwards*",
        location: "Alpha 2, Greater Noida - 201310",
        image: "/assets/img/projectdetails/svgtownsquare1.webp"
      },
      {
        id: 4,
        title: "Tulip Monsella",
        slug: "tulip-monsella-sector-53-gurgaon",
        type: "Residential",
        builder: "Tulip Infratech Pvt. Ltd.",
        price: "Rs. 8.2 Cr+*",
        location: "Sector 53, Gurugram - 122002",
        image: "/assets/img/projectdetails/tulipmonsella1.webp"
      },
      {
        id: 5,
        title: "Elan Miracle",
        slug: "elan-miracle-sector-84-gurgaon",
        type: "Mixed Use Property",
        builder: "Elan Group",
        price: "On Request*",
        location: "Sector 84, Gurugram - 122004",
        image: "/assets/img/projectdetails/elanmiracle1.webp"
      },
      {
        id: 6,
        title: "Trehan Iris Broadway",
        slug: "trehan-iris-broadway-greno-west",
        type: "Commercial",
        builder: "Trehan IRIS",
        price: "On Request*",
        location: "Ecotech 12, Greater Noida - 201306",
        image: "/assets/img/projectdetails/trehanirisbroadway1.webp"
      },
      {
        id: 7,
        title: "Godrej Zenith",
        slug: "godrej-zenith",
        type: "Residential",
        builder: "Godrej Properties",
        price: "₹1.45 Cr onwards*",
        location: "Sector 89, Gurugram",
        image: "/assets/img/projectdetails/godrejzenith1.webp"
      }
    ];

    setProperties(mockProperties);
  }, []);

  return (
    <div>
      <Hero />
      
      <div className="full-width-bg" style={{ padding: '4rem 0', backgroundColor: '#f5f5f5' }}>
        <div className="container" style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 20px' }}>
          <div className="section-title" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p className="fakeTitle" style={{ fontSize: '2.5rem', fontWeight: '800', color: '#333' }}>
              Featured <span className="bg-green" style={{ color: '#005b52' }}>Properties</span>
            </p>
          </div>
          
          <div className="properties-grid" style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
            gap: '2rem',
            justifyContent: 'center'
          }}>
             {properties.map(property => (
               <PropertyCard key={property.id} property={property} />
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;