import React, { useState } from 'react';
import { User, Heart, MessageSquare, Calendar, ChevronRight, Star, ExternalLink } from 'lucide-react';
import { vendors } from '../data/mockData';
import VendorCard from '../components/VendorCard';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('saved');
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const favoritedVendors = vendors.filter(v => favorites.includes(v.id));

  const mockEnquiries = [
    { id: 1, vendor: 'Elegance Decor', date: '2024-05-10', status: 'Response Received', message: 'Hi, I would like to book for my wedding on June 15th.' },
    { id: 2, vendor: 'Lens & Light Photography', date: '2024-05-12', status: 'Pending', message: 'Interested in your engagement package.' }
  ];

  return (
    <div className="section" style={{ background: 'var(--bg-primary)', minHeight: '80vh' }}>
      <div className="container">
        <div className="flex gap-8 profile-layout">
          {/* Sidebar */}
          <aside className="card" style={{ padding: '24px', height: 'fit-content' }}>
            <div className="flex flex-col items-center text-center mb-6">
              <div style={{ width: 80, height: 80, background: 'var(--bg-secondary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <User size={40} style={{ color: 'var(--primary)' }} />
              </div>
              <h3>Rahul Sharma</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Member since May 2024</p>
            </div>

            <nav className="flex flex-col gap-2">
              <button 
                className={`btn btn-full ${activeTab === 'saved' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setActiveTab('saved')}
                style={{ justifyContent: 'flex-start' }}
              >
                <Heart size={18} /> Saved Vendors
              </button>
              <button 
                className={`btn btn-full ${activeTab === 'enquiries' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setActiveTab('enquiries')}
                style={{ justifyContent: 'flex-start' }}
              >
                <MessageSquare size={18} /> My Enquiries
              </button>
              <button 
                className={`btn btn-full ${activeTab === 'events' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setActiveTab('events')}
                style={{ justifyContent: 'flex-start' }}
              >
                <Calendar size={18} /> My Events
              </button>
            </nav>
          </aside>

          {/* Main Content */}
          <div style={{ flex: 1 }}>
            {activeTab === 'saved' && (
              <div>
                <h2 className="mb-6">Saved Vendors ({favoritedVendors.length})</h2>
                {favoritedVendors.length > 0 ? (
                  <div className="grid grid-cols-2">
                    {favoritedVendors.map(v => <VendorCard key={v.id} vendor={v} />)}
                  </div>
                ) : (
                  <div className="card text-center" style={{ padding: '60px' }}>
                    <Heart size={48} style={{ color: 'var(--bg-secondary)', marginBottom: '16px' }} />
                    <p>You haven't saved any vendors yet.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'enquiries' && (
              <div>
                <h2 className="mb-6">My Enquiries</h2>
                <div className="flex flex-col gap-4">
                  {mockEnquiries.map(enq => (
                    <div key={enq.id} className="card" style={{ padding: '24px' }}>
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{enq.vendor}</h4>
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Enquired on {enq.date}</span>
                        </div>
                        <div className="badge badge-primary" style={{ background: enq.status === 'Pending' ? '#FEF3C7' : '#D1FAE5', color: enq.status === 'Pending' ? '#D97706' : '#065F46' }}>
                          {enq.status}
                        </div>
                      </div>
                      <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', background: 'var(--bg-secondary)', padding: '12px', borderRadius: 'var(--radius-md)' }}>
                        "{enq.message}"
                      </p>
                      <button className="btn btn-outline mt-4" style={{ fontSize: '0.85rem' }}>
                        View Conversation <ExternalLink size={14} className="ml-2" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'events' && (
              <div className="card text-center" style={{ padding: '60px' }}>
                <Calendar size={48} style={{ color: 'var(--bg-secondary)', marginBottom: '16px' }} />
                <h3>No Upcoming Events</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Start planning your event by contacting vendors!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
