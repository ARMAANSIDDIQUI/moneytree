import React from 'react';
import { Link } from 'react-router-dom';

const PropertyCard = ({ property }) => {
  return (
    <div className="swiper-slide" style={{ width: '100%', maxWidth: '400px', margin: '0 auto', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#fff' }}>
      <Link to={`/property/${property.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="featured-property-images" style={{ position: 'relative', height: '250px', overflow: 'hidden' }}>
          <img 
            src={property.image} 
            alt={property.title} 
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }} 
          />
        </div>

        <div style={{ padding: '24px' }}>
          <div className="property-type-labels" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <span className="property-type-label" style={{ 
              backgroundColor: '#e0f7fa', 
              color: '#00695c', 
              padding: '4px 12px', 
              borderRadius: '20px', 
              fontSize: '0.75rem', 
              fontWeight: '600' 
            }}>
              {property.type}
            </span>
          </div>

          <h3 className="property-title" style={{ fontSize: '1.25rem', fontWeight: '700', color: '#232323', marginBottom: '0.5rem', lineHeight: '1.4' }}>
            {property.title}
            {property.builder && (
              <span className="builder-label" style={{ color: '#6c757d', fontWeight: '600', fontSize: '0.85rem', display: 'block', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                 <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 22v-6.57" /><path d="M12 11h.01" /><path d="M12 7h.01" /><path d="M14 15.43V22" /><path d="M15 16a5 5 0 0 0-6 0" /><path d="M16 11h.01" /><path d="M16 7h.01" /><path d="M8 11h.01" /><path d="M8 7h.01" /><rect x="4" y="2" width="16" height="20" rx="2" />
                 </svg>
                 {property.builder}
              </span>
            )}
          </h3>

          <span className="featured-property-price" style={{
            display: 'inline-block',
            background: 'rgba(255,255,255,0.95)',
            color: '#005b52',
            padding: '0.25em 0em',
            marginBottom: '0.75em',
            borderRadius: '1em',
            fontSize: '1.25rem',
            fontWeight: 'bold'
          }}>
            {property.price}
          </span>

          {/* Location */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4em', fontSize: '0.98em', fontWeight: '600', borderRadius: '0.6em', marginBottom: '0.75em', color: '#333' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span style={{ fontSize: '0.875rem', color: '#444' }}>
              {property.location}
            </span>
          </div>

          <div className="action-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
            <span className="action-btn view-details" style={{ 
              backgroundColor: '#005b52', 
              color: '#fff', 
              padding: '10px 20px', 
              borderRadius: '6px', 
              fontSize: '0.9rem', 
              fontWeight: '500',
              transition: 'background-color 0.3s'
            }}>
              View Details
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default PropertyCard;
