import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navStyle = {
    background: isHome && !scrolled ? 'transparent' : 'rgba(255, 255, 255, 0.9)',
    backdropFilter: isHome && !scrolled ? 'none' : 'blur(12px)',
    borderBottom: isHome && !scrolled ? 'none' : '1px solid rgba(0,0,0,0.05)',
    boxShadow: scrolled ? 'var(--shadow-sm)' : 'none'
  };

  const linkColor = isHome && !scrolled ? '#ffffff' : 'var(--text-primary)';
  const logoColor = isHome && !scrolled ? '#ffffff' : 'var(--primary)';

  return (
    <nav className="navbar" style={navStyle}>
      <div className="container flex justify-between items-center">
        <Link to="/" className="logo" style={{ color: logoColor }}>
          <Heart size={28} fill="currentColor" />
          <span style={{ textTransform: 'lowercase', fontWeight: 800 }}>herewego</span>
        </Link>
        <div className="nav-links flex items-center gap-4">
          <Link to="/vendors?category=decorators" style={{ color: linkColor }}>Decorators</Link>
          <Link to="/vendors?category=photographers" style={{ color: linkColor }}>Photographers</Link>
          <Link to="/vendors" style={{ color: linkColor }}>All Vendors</Link>
          <Link to="/dashboard" style={{ color: linkColor }}>Dashboard</Link>
          <Link to="/register" style={{ color: linkColor, fontWeight: 600 }}>Register Vendor</Link>
          <Link to="/vendors" className="btn btn-primary" style={{ padding: '8px 20px', marginLeft: '16px' }}>
            Book Now
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
