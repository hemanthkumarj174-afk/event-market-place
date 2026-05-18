import React, { useState } from 'react';
import { categories, locations } from '../data/mockData';

const VendorRegistration = () => {
  const [formData, setFormData] = useState({
    businessName: '',
    category: '',
    location: '',
    phone: '',
    email: '',
    priceStart: '',
    about: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call to save vendor details
    console.log('Vendor Registration Submitted: ', formData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="section container text-center" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <h1 style={{ color: 'var(--primary)', marginBottom: '16px' }}>Registration Successful!</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px' }}>
          Welcome to **herewego**! Your vendor profile is currently under review. Our team will contact you shortly on {formData.phone} to verify your details.
        </p>
        <button onClick={() => window.location.href='/'} className="btn btn-primary mt-4">Return Home</button>
      </div>
    );
  }

  return (
    <div className="section" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="text-center mb-5">
          <h1 style={{ fontSize: '2.5rem' }}>Partner with herewego</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Join Vizianagaram's fastest-growing event marketplace and reach more customers.</p>
        </div>

        <div className="card" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            
            <div className="grid grid-cols-2">
              <div className="form-group flex flex-col gap-2">
                <label style={{ fontWeight: 600 }}>Business Name <span style={{ color: 'red' }}>*</span></label>
                <input 
                  type="text" 
                  name="businessName" 
                  required 
                  value={formData.businessName} 
                  onChange={handleChange} 
                  style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--bg-secondary)', fontSize: '1rem', outline: 'none' }}
                  placeholder="E.g., Royal Events Decorators"
                />
              </div>

              <div className="form-group flex flex-col gap-2">
                <label style={{ fontWeight: 600 }}>Primary Category <span style={{ color: 'red' }}>*</span></label>
                <select 
                  name="category" 
                  required 
                  value={formData.category} 
                  onChange={handleChange}
                  style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--bg-secondary)', fontSize: '1rem', outline: 'none', background: 'white' }}
                >
                  <option value="" disabled>Select a category</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2">
              <div className="form-group flex flex-col gap-2">
                <label style={{ fontWeight: 600 }}>Location (Vizianagaram) <span style={{ color: 'red' }}>*</span></label>
                <select 
                  name="location" 
                  required 
                  value={formData.location} 
                  onChange={handleChange}
                  style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--bg-secondary)', fontSize: '1rem', outline: 'none', background: 'white' }}
                >
                  <option value="" disabled>Select your area</option>
                  {locations.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              <div className="form-group flex flex-col gap-2">
                <label style={{ fontWeight: 600 }}>Starting Price <span style={{ color: 'red' }}>*</span></label>
                <input 
                  type="text" 
                  name="priceStart" 
                  required
                  value={formData.priceStart} 
                  onChange={handleChange} 
                  style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--bg-secondary)', fontSize: '1rem', outline: 'none' }}
                  placeholder="E.g., $500+ or Custom"
                />
              </div>
            </div>

            <div className="grid grid-cols-2">
              <div className="form-group flex flex-col gap-2">
                <label style={{ fontWeight: 600 }}>WhatsApp Number <span style={{ color: 'red' }}>*</span></label>
                <input 
                  type="tel" 
                  name="phone" 
                  required
                  value={formData.phone} 
                  onChange={handleChange} 
                  style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--bg-secondary)', fontSize: '1rem', outline: 'none' }}
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              <div className="form-group flex flex-col gap-2">
                <label style={{ fontWeight: 600 }}>Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--bg-secondary)', fontSize: '1rem', outline: 'none' }}
                  placeholder="hello@yourbusiness.com"
                />
              </div>
            </div>

            <div className="form-group flex flex-col gap-2">
              <label style={{ fontWeight: 600 }}>About Your Services <span style={{ color: 'red' }}>*</span></label>
              <textarea 
                name="about" 
                required
                value={formData.about} 
                onChange={handleChange} 
                rows="4"
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--bg-secondary)', fontSize: '1rem', outline: 'none', fontFamily: 'inherit' }}
                placeholder="Tell customers about your experience, specialties, and what makes you unique..."
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ padding: '16px', fontSize: '1.1rem', marginTop: '16px' }}>
              Submit Profile for Review
            </button>
            <p className="text-center" style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>
              By registering, you agree to herewego's terms and conditions.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VendorRegistration;
