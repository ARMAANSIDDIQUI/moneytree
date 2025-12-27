import React, { useState, useEffect } from 'react';
import PropertyCard from '../components/PropertyCard';

const PropertyListing = () => {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    // Mock data - replicating Home mock data for now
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
    <div className="property-listing-page" style={{ padding: '120px 0 60px', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <div className="container" style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 20px' }}>
        <div className="section-header" style={{ marginBottom: '40px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', color: '#005b52', marginBottom: '10px' }}>Properties</h1>
          <p style={{ color: '#666', fontSize: '1.1rem' }}>Find your dream property from our exclusive listings</p>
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
  );
};

export default PropertyListing;
