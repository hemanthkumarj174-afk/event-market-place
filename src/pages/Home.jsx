import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Grid, Camera, Sparkles, Scissors, Utensils, Flower2, MessageCircle } from 'lucide-react';
import { categories, locations, vendors } from '../data/mockData';
import VendorCard from '../components/VendorCard';

const getIcon = (iconName) => {
  const icons = {
    Camera: <Camera size={32} strokeWidth={1.5} />,
    Sparkles: <Sparkles size={32} strokeWidth={1.5} />,
    Scissors: <Scissors size={32} strokeWidth={1.5} />,
    Utensils: <Utensils size={32} strokeWidth={1.5} />,
    Flower2: <Flower2 size={32} strokeWidth={1.5} />
  };
  return icons[iconName];
};

const Home = () => {
  const navigate = useNavigate();
  const [searchCat, setSearchCat] = useState('');
  const [searchLoc, setSearchLoc] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchCat) params.append('category', searchCat);
    if (searchLoc) params.append('location', searchLoc);
    navigate(`/vendors?${params.toString()}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <img src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Wedding" className="hero-bg" />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Crafting Your Perfect Event</h1>
          <p>Discover and book the best decorators, photographers, makeup artists, and caterers in Vizianagaram.</p>
          
          <div className="event-selector mb-3" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '0.9rem', opacity: 0.9, textTransform: 'uppercase', letterSpacing: '1px' }}>What are you planning?</span>
            <div className="event-pills" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button type="button" className="btn event-pill" onClick={() => navigate('/vendors?category=decorators')}>Wedding</button>
              <button type="button" className="btn event-pill" onClick={() => navigate('/vendors?category=photographers')}>Engagement</button>
              <button type="button" className="btn event-pill" onClick={() => navigate('/vendors?category=caterers')}>Birthday</button>
              <button type="button" className="btn event-pill" onClick={() => navigate('/vendors?category=caterers')}>Corporate</button>
            </div>
          </div>

          
          <form className="search-box" onSubmit={handleSearch}>
            <div className="search-field">
              <Grid className="icon" size={20} />
              <select value={searchCat} onChange={(e) => setSearchCat(e.target.value)}>
                <option value="">All Services</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div className="search-field">
              <MapPin className="icon" size={20} />
              <select value={searchLoc} onChange={(e) => setSearchLoc(e.target.value)}>
                <option value="">Any Location</option>
                {locations.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn-primary m-2" style={{ padding: '12px 32px', borderRadius: 'var(--radius-xl)' }}>
              Search
            </button>
          </form>

          <div className="location-helper mt-3" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', fontSize: '0.85rem', flexWrap: 'wrap', opacity: 0.9 }}>
            <button type="button" onClick={() => setSearchLoc('Balaji Nagar')} style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'white' }} className="hover-lift">
              <MapPin size={14} /> Use my current location
            </button>
            <span>|</span>
            <span>
              Popular: 
              <span style={{ cursor: 'pointer', textDecoration: 'underline', margin: '0 4px' }} onClick={() => setSearchLoc('Kothapeta')}>Kothapeta</span>,
              <span style={{ cursor: 'pointer', textDecoration: 'underline', margin: '0 4px' }} onClick={() => setSearchLoc('Phool Bagh')}>Phool Bagh</span>,
              <span style={{ cursor: 'pointer', textDecoration: 'underline', margin: '0 4px' }} onClick={() => setSearchLoc('Cantonment')}>Cantonment</span>
            </span>
          </div>
        </div>

      </section>

      {/* Benefit Micro-Section */}
      <div className="benefit-bar" style={{ background: 'white', borderBottom: '1px solid var(--bg-secondary)', padding: '24px 0' }}>
        <div className="container flex justify-center items-center gap-4" style={{ flexWrap: 'wrap' }}>
           <div className="benefit-item" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', fontWeight: 500, color: 'var(--text-primary)' }}>
             <Search size={20} style={{ color: 'var(--primary)' }} /> Compare Portfolios
           </div>
           <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-light)' }} className="hidden-mobile"></div>
           <div className="benefit-item" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', fontWeight: 500, color: 'var(--text-primary)' }}>
             <Sparkles size={20} style={{ color: 'var(--primary)' }} /> Read Genuine Reviews
           </div>
           <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-light)' }} className="hidden-mobile"></div>
           <div className="benefit-item" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', fontWeight: 500, color: 'var(--text-primary)' }}>
             <MessageCircle size={20} style={{ color: 'var(--primary)' }} /> Connect Directly
           </div>
        </div>
      </div>

      {/* Categories Section */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 style={{ fontSize: '2.5rem' }}>Browse by Category</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Find exactly what you are looking for.</p>
          </div>
          <div className="grid grid-cols-4" style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
            {categories.map((cat, idx) => (
              <div key={idx} className="category-item" onClick={() => navigate(`/vendors?category=${cat.id}`)}>
                <div className="category-icon">
                  {getIcon(cat.icon)}
                </div>
                <span>{cat.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vendors Section */}
      <section className="section">
        <div className="container">
           <div className="flex justify-between items-center mb-5">
            <div>
              <h2 style={{ fontSize: '2.5rem' }}>Trending Vendors</h2>
              <p style={{ color: 'var(--text-secondary)' }}>Highly rated professionals loved by couples.</p>
            </div>
            <button className="btn btn-outline" onClick={() => navigate('/vendors')}>Explore All</button>
          </div>
          <div className="grid grid-cols-3">
            {vendors.slice(0, 3).map(vendor => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container text-center">
          <h2 className="mb-5" style={{ fontSize: '2.5rem' }}>How It Works</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="glass" style={{ padding: '40px 20px', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ width: 64, height: 64, background: 'var(--primary)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: '1.5rem', fontWeight: 'bold' }}>1</div>
              <h3>Search</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Browse through our curated list of verified top-tier professionals.</p>
            </div>
            <div className="glass" style={{ padding: '40px 20px', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ width: 64, height: 64, background: 'var(--primary)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: '1.5rem', fontWeight: 'bold' }}>2</div>
              <h3>Compare</h3>
              <p style={{ color: 'var(--text-secondary)' }}>View portfolios, transparent pricing, and genuine customer reviews.</p>
            </div>
            <div className="glass" style={{ padding: '40px 20px', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ width: 64, height: 64, background: '#25D366', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: '1.5rem', fontWeight: 'bold' }}>3</div>
              <h3>Connect</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Chat directly on WhatsApp. No middleman, no hidden fees.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
