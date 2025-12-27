import React, { useEffect } from 'react';

const Media = () => {
  useEffect(() => {
    // Load Instagram embed script
    const script = document.createElement('script');
    script.async = true;
    script.src = "http://www.instagram.com/embed.js";
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <main>
      <div className="page-top-banner">
        <img src="/assets/img/mt-bg-img3.webp" alt="contact page banner" />

        <div className="page-top-banner-content">
          <h2>
            Client Testimonials
          </h2>

          <p className="contact-breadcrumbs">
            <a href="/">HOME</a> &gt; Testimonials
          </p>
        </div>
      </div>

      <div className="media-page-grid">
        <div className="col-lg-4 col-md-6 col-sm-12 wow fadeInUp item" data-wow-delay="200ms">
          <div className="product-card">
            <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DGAvzf6vFj_/?utm_source=ig_embed&amp;utm_campaign=loading"
              data-instgrm-version="14" style={{
                background: '#FFF', border: 0, borderRadius: '3px',
                boxShadow: '0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)',
                margin: '1px', maxWidth: '540px', minWidth: '326px', padding: 0,
                width: 'calc(100% - 2px)'
              }}>
            </blockquote>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-12 wow fadeInUp item" data-wow-delay="200ms">
          <div className="product-card">
            <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DGku0uyvChq/?utm_source=ig_embed&amp;utm_campaign=loading"
              data-instgrm-version="14" style={{
                background: '#FFF', border: 0, borderRadius: '3px',
                boxShadow: '0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)',
                margin: '1px', maxWidth: '540px', minWidth: '326px', padding: 0,
                width: 'calc(100% - 2px)'
              }}>
            </blockquote>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-12 wow fadeInUp item" data-wow-delay="200ms">
          <div className="product-card">
            <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DHax-ijhbqF/?utm_source=ig_embed&amp;utm_campaign=loading"
              data-instgrm-version="14" style={{
                background: '#FFF', border: 0, borderRadius: '3px',
                boxShadow: '0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)',
                margin: '1px', maxWidth: '540px', minWidth: '326px', padding: 0,
                width: 'calc(100% - 2px)'
              }}>
            </blockquote>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-12 wow fadeInUp item" data-wow-delay="200ms">
          <div className="product-card">
            <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DGShxRmvRJF/?utm_source=ig_embed&amp;utm_campaign=loading"
              data-instgrm-version="14" style={{
                background: '#FFF', border: 0, borderRadius: '3px',
                boxShadow: '0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)',
                margin: '1px', maxWidth: '540px', minWidth: '326px', padding: 0,
                width: 'calc(100% - 2px)'
              }}>
            </blockquote>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-12 wow fadeInUp item" data-wow-delay="200ms">
          <div className="product-card">
            <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DFurczQBiQU/?utm_source=ig_embed&amp;utm_campaign=loading"
              data-instgrm-version="14" style={{
                background: '#FFF', border: 0, borderRadius: '3px',
                boxShadow: '0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)',
                margin: '1px', maxWidth: '540px', minWidth: '326px', padding: 0,
                width: 'calc(100% - 2px)'
              }}>
            </blockquote>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-12 wow fadeInUp item" data-wow-delay="200ms">
          <div className="product-card">
            <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DFcDICMPzJr/?utm_source=ig_embed&amp;utm_campaign=loading"
              data-instgrm-version="14" style={{
                background: '#FFF', border: 0, borderRadius: '3px',
                boxShadow: '0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)',
                margin: '1px', maxWidth: '540px', minWidth: '326px', padding: 0,
                width: 'calc(100% - 2px)'
              }}>
            </blockquote>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-12 wow fadeInUp item" data-wow-delay="200ms">
          <div className="product-card">
            <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DEpH7b_vFK6/?utm_source=ig_embed&amp;utm_campaign=loading"
              data-instgrm-version="14" style={{
                background: '#FFF', border: 0, borderRadius: '3px',
                boxShadow: '0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)',
                margin: '1px', maxWidth: '540px', minWidth: '326px', padding: 0,
                width: 'calc(100% - 2px)'
              }}>
            </blockquote>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-12 wow fadeInUp item" data-wow-delay="200ms">
          <div className="product-card">
            <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DECoZ1fM6IG/?utm_source=ig_embed&amp;utm_campaign=loading"
              data-instgrm-version="14" style={{
                background: '#FFF', border: 0, borderRadius: '3px',
                boxShadow: '0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)',
                margin: '1px', maxWidth: '540px', minWidth: '326px', padding: 0,
                width: 'calc(100% - 2px)'
              }}>
            </blockquote>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-12 wow fadeInUp item" data-wow-delay="200ms">
          <div className="product-card">
            <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DDwigxWPeSI/?utm_source=ig_embed&amp;utm_campaign=loading"
              data-instgrm-version="14" style={{
                background: '#FFF', border: 0, borderRadius: '3px',
                boxShadow: '0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)',
                margin: '1px', maxWidth: '540px', minWidth: '326px', padding: 0,
                width: 'calc(100% - 2px)'
              }}>
            </blockquote>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-12 wow fadeInUp item" data-wow-delay="200ms">
          <div className="product-card">
            <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DDefkPVvVcS/?utm_source=ig_embed&amp;utm_campaign=loading"
              data-instgrm-version="14" style={{
                background: '#FFF', border: 0, borderRadius: '3px',
                boxShadow: '0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)',
                margin: '1px', maxWidth: '540px', minWidth: '326px', padding: 0,
                width: 'calc(100% - 2px)'
              }}>
            </blockquote>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-12 wow fadeInUp item" data-wow-delay="200ms">
          <div className="product-card">
            <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DDMZjIigfU0/?utm_source=ig_embed&amp;utm_campaign=loading"
              data-instgrm-version="14" style={{
                background: '#FFF', border: 0, borderRadius: '3px',
                boxShadow: '0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)',
                margin: '1px', maxWidth: '540px', minWidth: '326px', padding: 0,
                width: 'calc(100% - 2px)'
              }}>
            </blockquote>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-12 wow fadeInUp item" data-wow-delay="200ms">
          <div className="product-card">
            <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DC6c1mDvRC0/?utm_source=ig_embed&amp;utm_campaign=loading"
              data-instgrm-version="14" style={{
                background: '#FFF', border: 0, borderRadius: '3px',
                boxShadow: '0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)',
                margin: '1px', maxWidth: '540px', minWidth: '326px', padding: 0,
                width: 'calc(100% - 2px)'
              }}>
            </blockquote>
          </div>
        </div>
      </div>

      <style>{`
        .media-page-grid {
            width: 80%;
            margin-inline: auto;
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            padding-top: 3rem;
            gap: 20px;
            justify-content: center;
        }

        @media (width < 1160px) {
            .media-page-grid {
                grid-template-columns: repeat(2, 1fr);
                justify-content: center;
            }
        }

        @media (width < 700px) {
            .media-page-grid {
                grid-template-columns: repeat(1, 1fr);
                justify-content: center;
            }
        }
      `}</style>
    </main>
  );
};

export default Media;