import { useState } from 'react';
import './CustomOrder.css';

const CustomOrder = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    fabric: 'Pure Silk',
    primaryColor: '#800000',
    notes: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your custom order request! Our master weavers will review your design and get back to you within 24 hours.');
  };

  return (
    <div className="custom-order-page container section-padding">
      <div className="custom-order-header">
        <h1 className="section-title">Design Your Dream Saree</h1>
        <p>Work directly with our master weavers to bring your unique vision to life. Fill out the details below to start the custom order process.</p>
      </div>

      <div className="custom-order-content">
        <div className="custom-order-form-container">
          <form className="custom-order-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="fabric">Fabric Preference</label>
                <select id="fabric" name="fabric" value={formData.fabric} onChange={handleChange}>
                  <option value="Pure Silk">Pure Silk</option>
                  <option value="Kanjeevaram">Kanjeevaram</option>
                  <option value="Banarasi">Banarasi</option>
                  <option value="Tussar Silk">Tussar Silk</option>
                  <option value="Cotton Silk">Cotton Silk</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="primaryColor">Primary Color</label>
                <div className="color-picker-wrapper">
                  <input type="color" id="primaryColor" name="primaryColor" value={formData.primaryColor} onChange={handleChange} />
                  <span>{formData.primaryColor}</span>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="design">Upload Design Reference (Optional)</label>
              <input type="file" id="design" name="design" accept="image/*" />
            </div>

            <div className="form-group">
              <label htmlFor="notes">Additional Design Notes</label>
              <textarea id="notes" name="notes" rows="4" value={formData.notes} onChange={handleChange} placeholder="Describe any specific motifs, zari work, or patterns you desire..."></textarea>
            </div>

            <button type="submit" className="btn btn-primary submit-btn">Submit Request</button>
          </form>
        </div>
        
        <div className="custom-order-info">
          <img src="/weaving-process.jpg" alt="Weaving process" className="info-img" />
          <div className="info-card">
            <h3>How it works</h3>
            <ol>
              <li>Submit your design requirements and references.</li>
              <li>Our design team consults with you to finalize details and pricing.</li>
              <li>A digital mockup is created for your approval.</li>
              <li>Master weavers begin the crafting process (typically 4-8 weeks).</li>
              <li>Your custom masterpiece is delivered to your doorstep.</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomOrder;
