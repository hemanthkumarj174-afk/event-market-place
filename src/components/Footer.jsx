import React from 'react';
import { Heart, Instagram, Facebook, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="grid grid-cols-4 gap-4 mb-5" style={{ paddingBottom: '40px', borderBottom: '1px solid #333' }}>
          <div>
            <Link to="/" className="flex items-center gap-2 mb-3 text-white" style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)', color: 'var(--primary)' }}>
              <Heart size={24} fill="currentColor" />
              <span style={{ textTransform: 'lowercase', fontWeight: 800 }}>herewego</span>
            </Link>
            <p style={{ color: '#aaa', fontSize: '0.9rem' }}>
              Your ultimate destination to find and book the best local event vendors for your dream day.
            </p>
          </div>
          <div>
            <h4 style={{ color: 'white', marginBottom: '20px' }}>Categories</h4>
            <div className="flex flex-col gap-2">
              <Link to="/vendors?category=decorators" style={{ color: '#aaa' }}>Decorators</Link>
              <Link to="/vendors?category=photographers" style={{ color: '#aaa' }}>Photographers</Link>
              <Link to="/vendors?category=makeup" style={{ color: '#aaa' }}>Makeup Artists</Link>
              <Link to="/vendors?category=caterers" style={{ color: '#aaa' }}>Caterers</Link>
            </div>
          </div>
          <div>
            <h4 style={{ color: 'white', marginBottom: '20px' }}>Company</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" style={{ color: '#aaa' }}>About Us</Link>
              <Link to="/" style={{ color: '#aaa' }}>How it Works</Link>
              <Link to="/" style={{ color: '#aaa' }}>Contact Support</Link>
            </div>
          </div>
          <div>
            <h4 style={{ color: 'white', marginBottom: '20px' }}>Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" style={{ color: '#aaa' }}><Instagram /></a>
              <a href="#" style={{ color: '#aaa' }}><Facebook /></a>
              <a href="#" style={{ color: '#aaa' }}><Twitter /></a>
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center" style={{ color: '#666', fontSize: '0.875rem' }}>
          <p>&copy; {new Date().getFullYear()} herewego. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/">Privacy Policy</Link>
            <Link to="/">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
