import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import PropertyListing from './pages/PropertyListing';
import PropertyDetails from './pages/PropertyDetails';
import CSR from './pages/CSR';
import Career from './pages/Career';
import Media from './pages/Media';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about-us" element={<About />} />
        <Route path="contact" element={<Contact />} />
        
        {/* Static Pages */}
        <Route path="csr" element={<CSR />} />
        <Route path="csr-policy" element={<CSR />} />
        <Route path="career" element={<Career />} />
        <Route path="media" element={<Media />} />
        <Route path="terms-and-conditions" element={<Terms />} />
        <Route path="privacy-policy" element={<Privacy />} />

        {/* Property Routes */}
        <Route path="projects" element={<PropertyListing />} />
        <Route path="category/:categorySlug" element={<PropertyListing />} />
        <Route path="property/:slug" element={<PropertyDetails />} />
        
        {/* Add more routes here as we migrate pages */}
        <Route path="*" element={<div style={{padding: '50px', textAlign: 'center'}}><h2>404 - Page Not Found</h2></div>} />
      </Route>
    </Routes>
  );
}

export default App;