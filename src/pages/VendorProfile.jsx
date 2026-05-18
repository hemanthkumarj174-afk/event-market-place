import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, MapPin, MessageCircle, ArrowLeft, CheckCircle, Clock, Calendar, TrendingUp, User, Wallet, Flag, ShieldCheck } from 'lucide-react';
import { vendors } from '../data/mockData';
import Breadcrumbs from '../components/Breadcrumbs';
import { motion } from 'framer-motion';

const VendorProfile = () => {
  const { id } = useParams();
  const vendor = vendors.find(v => v.id === id);

  const [bookingForm, setBookingForm] = React.useState({
    name: '',
    date: '',
    eventType: '',
    budget: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({ ...prev, [name]: value }));
  };

  if (!vendor) {
    return (
      <div className="section text-center">
        <h2>Vendor Not Found</h2>
        <Link to="/vendors" className="btn btn-primary mt-4">Browse Vendors</Link>
      </div>
    );
  }

  const handleWhatsApp = () => {
    const { name, date, eventType, budget } = bookingForm;
    let text = `Hi ${vendor.name}, I found you on Outer Celestial. `;
    if (name) text += `My name is ${name}. `;
    if (eventType) text += `I'm planning a ${eventType}. `;
    if (date) text += `Target date: ${date}. `;
    if (budget) text += `My budget is around ${budget}. `;
    text += `I'd like to inquire about your services.`;
    
    window.open(`https://wa.me/${vendor.phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="section" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <Breadcrumbs paths={[
          { label: vendor.category, link: `/vendors?category=${vendor.category}` },
          { label: vendor.name }
        ]} />
        
        {/* Gallery Hero */}
        <motion.div 
          className="profile-gallery"
          layoutId={`card-${vendor.id}`}
        >
          {vendor.portfolio.map((img, idx) => (
            <motion.img 
              key={idx} 
              src={img} 
              alt={`Portfolio ${idx + 1}`} 
              loading="lazy" 
              layoutId={idx === 0 ? `img-${vendor.id}` : undefined}
            />
          ))}
        </motion.div>

        {/* Header Info */}
        <div className="flex justify-between items-center mb-5" style={{ flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ flex: 1 }}>
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <motion.h1 layoutId={`title-${vendor.id}`} style={{ fontSize: '3rem', marginBottom: 0 }}>{vendor.name}</motion.h1>
              <div className="flex gap-2">
                {vendor.isVerified && <CheckCircle size={24} color="#D4AF37" fill="rgba(212, 175, 55, 0.1)" />}
                <div className="badge badge-primary" style={{ fontSize: '1rem', padding: '6px 12px' }}>{vendor.bookingsCount}+ Projects Completed</div>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-secondary flex-wrap mb-4">
              <div className="badge badge-primary">{vendor.category.replace('-', ' ')}</div>
              <div className="flex items-center gap-1">
                <MapPin size={16} /> {vendor.location}
              </div>
              <div className="badge-rating" style={{ padding: '6px 12px', borderRadius: '4px' }}>
                <Star size={16} fill="currentColor" />
                <span>{vendor.rating} ({vendor.reviews} Reviews)</span>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex gap-3 mb-4 flex-wrap">
              {vendor.badges.map((badge, idx) => (
                <div 
                  key={idx} 
                  className="trust-badge" 
                  title={`${badge}: Verified by Outer Celestial team.`}
                >
                  <ShieldCheck size={14} /> {badge}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="profile-layout">
          {/* Main Content */}
          <div>
            <div className="card" style={{ padding: '32px', marginBottom: '32px' }}>
              <h2 className="mb-4">About the Vendor</h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>{vendor.about}</p>
            </div>

            <div className="card" style={{ padding: '32px', marginBottom: '32px' }}>
              <h2 className="mb-4">Packages & Pricing</h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>{vendor.package}</p>
            </div>
          </div>

          {/* Sticky Booking Card */}
          <aside className="booking-card card">
            <h3 className="mb-4">Check Availability</h3>
            
            <div className="flex flex-col gap-4 mb-5">
              <div className="input-group">
                <label className="flex items-center gap-2 mb-2" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                  <User size={14} /> Your Name
                </label>
                <input 
                  type="text" 
                  name="name"
                  placeholder="e.g. Rahul Sharma"
                  value={bookingForm.name}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>

              <div className="input-group">
                <label className="flex items-center gap-2 mb-2" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                  <Calendar size={14} /> Event Date
                </label>
                <input 
                  type="date" 
                  name="date"
                  value={bookingForm.date}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>

              <div className="input-group">
                <label className="flex items-center gap-2 mb-2" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                  <TrendingUp size={14} /> Event Type
                </label>
                <select 
                  name="eventType"
                  value={bookingForm.eventType}
                  onChange={handleInputChange}
                  className="form-input"
                >
                  <option value="">Select Event</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Engagement">Engagement</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Corporate">Corporate</option>
                </select>
              </div>

              <div className="input-group">
                <label className="flex items-center gap-2 mb-2" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                  <Wallet size={14} /> Budget Range
                </label>
                <input 
                  type="text" 
                  name="budget"
                  placeholder="e.g. $1000 - $1500"
                  value={bookingForm.budget}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 mb-4">
              <div className="flex items-center gap-2 text-secondary" style={{ fontSize: '0.85rem' }}>
                <Clock size={14} /> <strong>Response Time:</strong> {vendor.responseTime}
              </div>
              <div className="flex items-center gap-2 text-secondary" style={{ fontSize: '0.85rem' }}>
                <Calendar size={14} /> <strong>Available:</strong> {vendor.workingDays}
              </div>
            </div>

            <button onClick={handleWhatsApp} className="btn btn-whatsapp btn-full hover-lift" style={{ padding: '16px', fontSize: '1.1rem' }}>
              <MessageCircle size={24} /> Contact on WhatsApp
            </button>
            <div className="text-center mt-3" style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
              Direct contact. No platform fees.
            </div>

            <button 
              className="btn-report mt-5" 
              onClick={() => alert('Vendor reported. Our moderation team will review this profile.')}
            >
              <Flag size={14} /> Report this vendor
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default VendorProfile;
