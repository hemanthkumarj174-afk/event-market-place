import React from 'react';
import { Star, MapPin, MessageCircle, CheckCircle, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const VendorCard = ({ vendor }) => {
  const [isFavorite, setIsFavorite] = React.useState(() => {
    const saved = localStorage.getItem('favorites');
    const favorites = saved ? JSON.parse(saved) : [];
    return favorites.includes(vendor.id);
  });

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const saved = localStorage.getItem('favorites');
    let favorites = saved ? JSON.parse(saved) : [];
    
    if (isFavorite) {
      favorites = favorites.filter(id => id !== vendor.id);
    } else {
      favorites.push(vendor.id);
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    setIsFavorite(!isFavorite);
  };
  const handleWhatsApp = (e) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(`https://wa.me/${vendor.phone}?text=Hi%20${encodeURIComponent(vendor.name)},%20I%20found%20you%20on%20herewego%20and%20would%20like%20to%20inquire%20about%20your%20services.`, '_blank');
  };

  return (
    <motion.div
      layoutId={`card-${vendor.id}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Link 
        to={`/vendor/${vendor.id}`} 
        className={`card hover-lift ${vendor.isVerified ? 'verified-card' : ''}`}
        style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
      >
        <div className="vendor-card-img-wrapper">
          <motion.img 
            layoutId={`img-${vendor.id}`}
            src={vendor.image} 
            alt={vendor.name} 
            loading="lazy" 
          />
          <div style={{ position: 'absolute', top: 16, right: 16, display: 'flex', gap: '8px', zIndex: 10 }}>
            <button 
              onClick={toggleFavorite}
              className={`btn-icon ${isFavorite ? 'active' : ''}`}
              style={{ 
                background: 'rgba(255, 255, 255, 0.9)', 
                padding: '8px', 
                borderRadius: '50%', 
                display: 'flex', 
                color: isFavorite ? '#EF4444' : 'var(--text-secondary)',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
            {vendor.isVerified && (
              <span className="badge" style={{ background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle size={12} /> Verified
              </span>
            )}
          </div>
        </div>
        <div className="vendor-card-content" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <motion.h3 layoutId={`title-${vendor.id}`} className="vendor-title">{vendor.name}</motion.h3>
          <div className="vendor-meta">
            <div className="badge-rating" style={{ padding: '4px 8px', borderRadius: '4px', background: '#FFFDF0', color: '#F59E0B', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600, fontSize: '0.8rem' }}>
              <Star size={14} fill="currentColor" />
              <span>{vendor.rating} ({vendor.reviews}) | {vendor.bookingsCount}+ bookings</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <MapPin size={14} />
              <span>{vendor.location}</span>
            </div>
          </div>
          
          <div className="vendor-footer" style={{ marginTop: 'auto' }}>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Starting from</span>
              <div className="vendor-price">{vendor.price}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={handleWhatsApp} className="btn btn-whatsapp" style={{ padding: '8px 16px', fontSize: '0.9rem', borderRadius: '24px' }}>
                <MessageCircle size={16} /> WhatsApp
              </button>
            </div>
          </div>
        </div>
      </Link>
      
      {/* Mobile Sticky CTA */}
      <div className="mobile-cta-bar show-mobile">
        <button onClick={handleWhatsApp} className="btn btn-whatsapp flex-1" style={{ borderRadius: 'var(--radius-md)' }}>
          <MessageCircle size={18} /> WhatsApp Now
        </button>
        <button onClick={toggleFavorite} className={`btn btn-outline ${isFavorite ? 'active' : ''}`} style={{ padding: '12px' }}>
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>
    </motion.div>
  );
};

export default VendorCard;
