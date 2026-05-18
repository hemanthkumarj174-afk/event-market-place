import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumbs = ({ paths = [] }) => {
  return (
    <nav className="breadcrumbs-nav mb-6" aria-label="Breadcrumb">
      <ol className="flex items-center gap-2 text-sm" style={{ listStyle: 'none', padding: 0 }}>
        <li>
          <Link to="/" className="flex items-center gap-1 hover:text-primary transition-colors" style={{ color: 'var(--text-secondary)' }}>
            <Home size={14} /> Home
          </Link>
        </li>
        
        <li className="flex items-center gap-2">
          <ChevronRight size={14} style={{ color: 'var(--text-light)' }} />
          <Link to="/vendors" className="hover:text-primary transition-colors" style={{ color: 'var(--text-secondary)' }}>
            Vendors
          </Link>
        </li>

        {paths.map((path, index) => (
          <li key={index} className="flex items-center gap-2">
            <ChevronRight size={14} style={{ color: 'var(--text-light)' }} />
            {path.link ? (
              <Link 
                to={path.link} 
                className="hover:text-primary transition-colors capitalize" 
                style={{ color: 'var(--text-secondary)' }}
              >
                {path.label}
              </Link>
            ) : (
              <span className="font-semibold capitalize" style={{ color: 'var(--text-primary)' }}>
                {path.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
