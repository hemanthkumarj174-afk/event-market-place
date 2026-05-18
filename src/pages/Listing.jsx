import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import VendorCard from '../components/VendorCard';
import { vendors, categories, locations } from '../data/mockData';
import { Search, SlidersHorizontal, X, Bookmark, Flag, Filter } from 'lucide-react';

const Listing = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Sync state from URL
  const params = new URLSearchParams(location.search);
  const catFilter = params.get('category') || 'all';
  const locFilter = params.get('location') || 'all';
  const sortBy = params.get('sortBy') || 'newest';
  const searchQuery = params.get('q') || '';

  const updateFilters = (updates) => {
    const newParams = new URLSearchParams(location.search);
    Object.entries(updates).forEach(([key, value]) => {
      if (value && value !== 'all') {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
    });
    navigate(`/vendors?${newParams.toString()}`);
  };

  const handleSearch = (query) => {
    const updates = { q: query };
    // Simple forgying logic
    const lowerQuery = query.toLowerCase();
    categories.forEach(cat => {
      if (lowerQuery.includes(cat.id) || lowerQuery.includes(cat.name.toLowerCase())) {
        updates.category = cat.id;
      }
    });
    locations.forEach(loc => {
      if (lowerQuery.includes(loc.toLowerCase())) {
        updates.location = loc;
      }
    });
    updateFilters(updates);
  };

  const filteredVendors = vendors
    .filter(v => {
      let match = true;
      if (catFilter && catFilter !== 'all' && v.category !== catFilter) match = false;
      if (locFilter && locFilter !== 'all' && v.location !== locFilter) match = false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const inName = v.name.toLowerCase().includes(q);
        const inAbout = v.about.toLowerCase().includes(q);
        const inCat = v.category.toLowerCase().includes(q);
        const inLoc = v.location.toLowerCase().includes(q);
        if (!inName && !inAbout && !inCat && !inLoc) match = false;
      }
      return match;
    })
    .sort((a, b) => {
      if (sortBy === 'rated') return b.reviews - a.reviews;
      if (sortBy === 'cheapest') {
        const priceA = parseInt(a.price.replace(/[^0-9]/g, '')) || 0;
        const priceB = parseInt(b.price.replace(/[^0-9]/g, '')) || 0;
        return priceA - priceB;
      }
      if (sortBy === 'newest') return new Date(b.addedDate) - new Date(a.addedDate);
      return 0;
    });

  return (
    <div className="section" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="flex justify-between items-end mb-6" style={{ flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Find the Perfect Event Vendor</h1>
            
            <div className="search-bar-inline mt-4 mb-4">
              <Search className="icon" size={18} />
              <input 
                type="text" 
                placeholder="Search name, category, or location (e.g. photographers in Kothapeta)..." 
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', padding: '10px' }}
              />
            </div>

            <div className="flex gap-2 mb-4 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
              <button 
                className={`chip ${catFilter === 'decorators' ? 'active' : ''}`}
                onClick={() => updateFilters({ category: 'decorators' })}
              >
                Wedding Decorators
              </button>
              <button 
                className="chip"
                onClick={() => setSortBy('cheapest')}
              >
                Budget Friendly
              </button>
              <button 
                className={`chip ${sortBy === 'rated' ? 'active' : ''}`}
                onClick={() => updateFilters({ sortBy: 'rated' })}
              >
                Top Rated
              </button>
            </div>
          </div>
          
          <div className="flex gap-3 items-center mb-4">
            <button 
              className="btn btn-outline show-mobile" 
              onClick={() => setIsDrawerOpen(true)}
              style={{ padding: '8px 16px' }}
            >
              <SlidersHorizontal size={16} /> Filters
            </button>
            <div className="flex items-center gap-2">
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Sort by:</span>
              <select 
                value={sortBy} 
                onChange={(e) => updateFilters({ sortBy: e.target.value })}
                style={{ padding: '8px', borderRadius: 'var(--radius-md)', border: '1px solid var(--bg-secondary)', outline: 'none', background: 'white' }}
              >
                <option value="newest">Newest First</option>
                <option value="rated">Most Rated</option>
                <option value="cheapest">Cheapest First</option>
              </select>
            </div>
          </div>
        </div>

        <div className="listing-layout">
          {/* Sidebar / Drawer */}
          <aside className={`filter-sidebar ${isDrawerOpen ? 'drawer-open' : ''}`}>
            <div className="flex justify-between items-center mb-4 show-mobile">
              <h3>Filters</h3>
              <button onClick={() => setIsDrawerOpen(false)} style={{ fontSize: '1.5rem' }}>&times;</button>
            </div>
            
            <div className="filter-group">
              <h4>Category</h4>
              <label className="filter-label">
                <input 
                  type="radio" 
                  name="category" 
                  checked={catFilter === 'all'} 
                  onChange={() => updateFilters({ category: 'all' })} 
                />
                All Categories
              </label>
              {categories.map(cat => (
                <label key={cat.id} className="filter-label">
                  <input 
                    type="radio" 
                    name="category" 
                    checked={catFilter === cat.id} 
                    onChange={() => updateFilters({ category: cat.id })} 
                  />
                  {cat.name}
                </label>
              ))}
            </div>

            <div className="filter-group">
              <h4>Location</h4>
              <label className="filter-label">
                <input 
                  type="radio" 
                  name="location" 
                  checked={locFilter === 'all'} 
                  onChange={() => updateFilters({ location: 'all' })} 
                />
                All Locations
              </label>
              {locations.map(loc => (
                <label key={loc} className="filter-label">
                  <input 
                    type="radio" 
                    name="location" 
                    checked={locFilter === loc} 
                    onChange={() => updateFilters({ location: loc })} 
                  />
                  {loc}
                </label>
              ))}
            </div>
            
            <button 
              className="btn btn-primary btn-full"
              onClick={() => { navigate('/vendors'); setIsDrawerOpen(false); }}
            >
              Clear Filters
            </button>
            <button 
              className="btn btn-primary btn-full mt-3 show-mobile sticky-bottom"
              onClick={() => setIsDrawerOpen(false)}
            >
              Apply Filters
            </button>
          </aside>

          {/* Grid */}
          <div>
            <div className="grid grid-cols-2">
              {filteredVendors.length > 0 ? (
                filteredVendors.map(vendor => (
                  <VendorCard key={vendor.id} vendor={vendor} />
                ))
              ) : (
                <div className="text-center w-full" style={{ gridColumn: '1 / -1', padding: '60px 0' }}>
                  <img src="https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&q=80&w=200" alt="Empty" style={{ margin: '0 auto 20px', borderRadius: '50%', opacity: 0.5, filter: 'grayscale(1)' }} />
                  <h3 style={{ color: 'var(--text-secondary)' }}>No vendors found matching your criteria.</h3>
                  <button className="btn btn-outline mt-4" onClick={() => { setCatFilter(''); setLocFilter(''); }}>View All Vendors</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Listing;
