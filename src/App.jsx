import React, { useState } from 'react';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('pilgrimage');
  
  // Form State
  const [formData, setFormData] = useState({
    destination: '',
    tripType: '',
    vehicleType: '',
    vehicleName: '',
    departureDate: '',
    departureTime: { hour: '1', min: '00', period: 'AM' },
    arrivalDate: '',
    arrivalTime: { hour: '1', min: '00', period: 'AM' },
    pickupPoint: '',
    customerName: '',
    phone: '',
    email: '',
    notes: ''
  });

  const [stops, setStops] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTimeChange = (type, field, value) => {
    setFormData(prev => ({
      ...prev,
      [type]: { ...prev[type], [field]: value }
    }));
  };

  const handleAddStop = () => {
    setStops([...stops, '']);
  };

  const handleStopChange = (index, value) => {
    const newStops = [...stops];
    newStops[index] = value;
    setStops(newStops);
  };

  const handleRemoveStop = (index) => {
    setStops(stops.filter((_, i) => i !== index));
  };

  const handleBookNow = (dest) => {
    setFormData(prev => ({ ...prev, destination: dest }));
    document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic Validation
    const requiredFields = ['destination', 'tripType', 'vehicleType', 'departureDate', 'customerName', 'phone', 'email'];
    const missingFields = requiredFields.filter(field => !formData[field]);
    
    if (missingFields.length > 0) {
      alert(`Please fill in all required fields: ${missingFields.join(', ')}`);
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      alert('Enquiry Sent Successfully! Our team will contact you shortly.');
      setIsSubmitting(false);
      // Reset form
      setFormData({
        destination: '',
        tripType: '',
        vehicleType: '',
        vehicleName: '',
        departureDate: '',
        departureTime: { hour: '1', min: '00', period: 'AM' },
        arrivalDate: '',
        arrivalTime: { hour: '1', min: '00', period: 'AM' },
        pickupPoint: '',
        customerName: '',
        phone: '',
        email: '',
        notes: ''
      });
      setStops([]);
    }, 1500);
  };

  // Dynamic Map URL based on destination
  const mapQuery = formData.destination === 'local' ? 'Delhi' : (formData.destination || 'Delhi');
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <>
      <div className="app-container enquiry-container" id="enquiry-form">
        {/* Header */}
        <div className="header-section">
          <button className="back-button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Back
          </button>
          <div className="header-text">
            <h1>Send Enquiry</h1>
            <p>"Book Bus, Tempo Traveller & Car at Best Price in Delhi NCR"</p>
          </div>
        </div>

        <div className="main-content">
          {/* Form Section */}
          <div className="form-container">
            <div className="section-title">
              <span className="section-num">1</span>
              Vehicle Details
            </div>

            <div className="form-grid">
              <div className="input-wrapper select-wrapper">
                <label>Destination</label>
                <select 
                  className="input-field" 
                  autoComplete="off"
                  name="destination"
                  value={formData.destination}
                  onChange={handleInputChange}
                >
                  <option value="" disabled>Select Destination</option>
                  <option value="local">Local City Travel</option>
                  <option value="Agra">Agra</option>
                  <option value="Jaipur">Jaipur</option>
                  <option value="Manali">Manali</option>
                  <option value="outstation">Other Outstation</option>
                </select>
              </div>
              <div className="input-wrapper select-wrapper">
                <label>Trip Type</label>
                <select 
                  className="input-field" 
                  autoComplete="off"
                  name="tripType"
                  value={formData.tripType}
                  onChange={handleInputChange}
                >
                  <option value="" disabled>Select Trip Type</option>
                  <option value="oneway">One Way</option>
                  <option value="roundtrip">Round Trip</option>
                </select>
              </div>

              <div className="input-wrapper select-wrapper">
                <label>Vehicle Type</label>
                <select 
                  className="input-field" 
                  autoComplete="off"
                  name="vehicleType"
                  value={formData.vehicleType}
                  onChange={handleInputChange}
                >
                  <option value="" disabled>Select Vehicle Type</option>
                  <option value="ac_seater">AC Seater Buses</option>
                  <option value="ac_sleeper">AC Sleeper Buses</option>
                  <option value="traveller">Traveller / Minivan</option>
                  <option value="car_suv">Car / SUV / Sedan</option>
                </select>
              </div>
              <div className="input-wrapper select-wrapper">
                <label>Vehicle Name</label>
                <select 
                  className="input-field" 
                  autoComplete="off"
                  name="vehicleName"
                  value={formData.vehicleName}
                  onChange={handleInputChange}
                >
                  <option value="" disabled>Select Vehicle Name</option>
                  <option value="tata_21">TATA Bus 21 seater (2+1) AC Deluxe</option>
                  <option value="tata_27">TATA 27 seater (2+2) AC Deluxe</option>
                  <option value="tata_41">TATA 41 Seater (2+2) AC Deluxe</option>
                  <option value="tata_45">TATA 45 Seater (2+2) AC Deluxe</option>
                  <option value="leyland_49">Leyland 49 Seater (2+2) AC Deluxe</option>
                  <option value="volvo_45">Volvo 45 Seater (2+2) AC Luxury</option>
                </select>
              </div>

              <div className="input-wrapper date-wrapper">
                <label>Departure Date</label>
                <input 
                  type="date" 
                  className="input-field" 
                  autoComplete="off"
                  name="departureDate"
                  value={formData.departureDate}
                  onChange={handleInputChange}
                />
              </div>
              <div className="input-wrapper">
                <label className="time-label-main">Departure Time</label>
                <div className="time-row">
                  <div className="input-wrapper select-wrapper" style={{ marginTop: 0 }}>
                    <select 
                      className="input-field" 
                  autoComplete="off"
                      value={formData.departureTime.hour}
                      onChange={(e) => handleTimeChange('departureTime', 'hour', e.target.value)}
                    >
                      {[...Array(12)].map((_, i) => (
                        <option key={i+1} value={i+1}>{i+1}</option>
                      ))}
                    </select>
                  </div>
                  <div className="input-wrapper select-wrapper" style={{ marginTop: 0 }}>
                    <select 
                      className="input-field" 
                  autoComplete="off"
                      value={formData.departureTime.min}
                      onChange={(e) => handleTimeChange('departureTime', 'min', e.target.value)}
                    >
                      <option value="00">00</option>
                      <option value="30">30</option>
                    </select>
                  </div>
                  <div className="input-wrapper select-wrapper" style={{ marginTop: 0 }}>
                    <select 
                      className="input-field" 
                  autoComplete="off"
                      value={formData.departureTime.period}
                      onChange={(e) => handleTimeChange('departureTime', 'period', e.target.value)}
                    >
                      <option value="AM">AM</option>
                      <option value="PM">PM</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="input-wrapper date-wrapper">
                <label>Arrival Date</label>
                <input 
                  type="date" 
                  className="input-field" 
                  autoComplete="off"
                  name="arrivalDate"
                  value={formData.arrivalDate}
                  onChange={handleInputChange}
                />
              </div>
              <div className="input-wrapper">
                <label className="time-label-main">Arrival Time</label>
                <div className="time-row">
                  <div className="input-wrapper select-wrapper" style={{ marginTop: 0 }}>
                    <select 
                      className="input-field" 
                  autoComplete="off"
                      value={formData.arrivalTime.hour}
                      onChange={(e) => handleTimeChange('arrivalTime', 'hour', e.target.value)}
                    >
                      {[...Array(12)].map((_, i) => (
                        <option key={i+1} value={i+1}>{i+1}</option>
                      ))}
                    </select>
                  </div>
                  <div className="input-wrapper select-wrapper" style={{ marginTop: 0 }}>
                    <select 
                      className="input-field" 
                  autoComplete="off"
                      value={formData.arrivalTime.min}
                      onChange={(e) => handleTimeChange('arrivalTime', 'min', e.target.value)}
                    >
                      <option value="00">00</option>
                      <option value="30">30</option>
                    </select>
                  </div>
                  <div className="input-wrapper select-wrapper" style={{ marginTop: 0 }}>
                    <select 
                      className="input-field" 
                  autoComplete="off"
                      value={formData.arrivalTime.period}
                      onChange={(e) => handleTimeChange('arrivalTime', 'period', e.target.value)}
                    >
                      <option value="AM">AM</option>
                      <option value="PM">PM</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="input-wrapper full-width">
                <input 
                  type="text" 
                  className="input-field" 
                  autoComplete="off"
                  placeholder="Enter Pickup Point" 
                  name="pickupPoint"
                  value={formData.pickupPoint}
                  onChange={handleInputChange}
                />
              </div>

              {stops.map((stop, index) => (
                <div className="input-wrapper full-width" key={index}>
                  <div className="stop-action">
                    <button type="button" className="remove-btn" onClick={() => handleRemoveStop(index)}>Remove</button>
                  </div>
                  <input 
                    type="text" 
                    className="input-field" 
                  autoComplete="off"
                    placeholder={`Add Stop ${index + 1}`} 
                    value={stop}
                    onChange={(e) => handleStopChange(index, e.target.value)}
                  />
                </div>
              ))}

              <div className="full-width">
                <button type="button" className="add-stop-btn" onClick={handleAddStop}>+ Add Stop</button>
              </div>
            </div>

            <div className="section-title">
              <span className="section-num">2</span>
              Customer Information
            </div>

            <div className="form-grid">
              <div className="input-wrapper">
                <input 
                  type="text" 
                  className="input-field" 
                  autoComplete="off"
                  placeholder="Full Name" 
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleInputChange}
                />
              </div>
              <div className="input-wrapper">
                <input 
                  type="text" 
                  className="input-field" 
                  autoComplete="off"
                  placeholder="Phone Number" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>
              <div className="input-wrapper full-width">
                <input 
                  type="email" 
                  className="input-field" 
                  autoComplete="off"
                  placeholder="Official Email Address" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
              <div className="input-wrapper full-width">
                <label className="notes-label">NOTES</label>
                <textarea 
                  className="input-field" 
                  autoComplete="off"
                  placeholder="Type Here...." 
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                ></textarea>
              </div>
            </div>
          </div>

          {/* Info Section */}
          <div className="info-container">
            <div className="map-card">
              <iframe 
                width="100%"
                height="100%"
                frameBorder="0"
                src={mapUrl} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade">
              </iframe>
              <div className="map-stats">
                <div className="stat-badge">
                  <div className="stat-badge-label">DISTANCE</div>
                  <div className="stat-badge-value">200 km</div>
                </div>
                <div className="stat-badge">
                  <div className="stat-badge-label">EST. TIME</div>
                  <div className="stat-badge-value">11h 20m</div>
                </div>
                <div className="stat-badge">
                  <div className="stat-badge-label">STOPS</div>
                  <div className="stat-badge-value">2 Stops</div>
                </div>
              </div>
            </div>

            <img src="/bus-image.png" alt="Bus" className="bus-image" onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=600&h=400';
            }} />

            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon icon-red">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>
                </div>
                <div>
                  <div className="feature-value">5000+</div>
                  <div className="feature-label">HAPPY CUSTOMERS</div>
                </div>
              </div>

              <div className="feature-card">
                <div className="feature-icon icon-green">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </div>
                <div>
                  <div className="feature-value">24x7</div>
                  <div className="feature-label">GLOBAL SUPPORT</div>
                </div>
              </div>

              <div className="feature-card">
                <div className="feature-icon icon-gray">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
                </div>
                <div>
                  <div className="feature-value">Best Price</div>
                  <div className="feature-label">GUARANTEED</div>
                </div>
              </div>

              <div className="feature-card">
                <div className="feature-icon icon-orange">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>
                </div>
                <div>
                  <div className="feature-value">Verified</div>
                  <div className="feature-label">ELITE DRIVERS</div>
                </div>
              </div>
            </div>

            <div className="reviews-card">
              <div className="avatar-group">
                <img className="avatar" src="https://i.pravatar.cc/100?img=11" alt="user" />
                <img className="avatar" src="https://i.pravatar.cc/100?img=12" alt="user" />
                <img className="avatar" src="https://i.pravatar.cc/100?img=13" alt="user" />
                <div className="avatar avatar-more">+1k</div>
              </div>
              <div className="review-stats">
                <div className="review-score">
                  4.8 <span className="stars">★★★★☆</span>
                </div>
                <div className="review-count">1,000+ GOOGLE REVIEWS</div>
              </div>
            </div>
          </div>
        </div>

        <button 
          className="submit-btn" 
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'SENDING...' : 'SEND ENQUIRY'}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </div>

      <div className="services-section">
        <div className="app-container services-container">
          <div className="services-header">
            <h2>Services We Provide</h2>
            <p>Choose the right bus as per your group size:</p>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18"></path><path d="M9 8h1"></path><path d="M9 12h1"></path><path d="M9 16h1"></path><path d="M14 8h1"></path><path d="M14 12h1"></path><path d="M14 16h1"></path><path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"></path></svg>
              </div>
              <div className="service-content">
                <h3>Local &amp; Outstation</h3>
                <p>Seamless travel across cities or<br />short local transits.</p>
              </div>
            </div>

            <div className="service-card">
              <div className="service-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.6L3 8l6 4-3 3-3-1-2 2 4.5 4.5 4.5 4.5 2-2-1-3 3-3 4 6l1.2-.7c.4-.2.7-.6.6-1.1z"></path></svg>
              </div>
              <div className="service-content">
                <h3>Airport Transfers</h3>
                <p>Punctual pickups and drop-offs<br />for VIP delegations.</p>
              </div>
            </div>

            <div className="service-card">
              <div className="service-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
              </div>
              <div className="service-content">
                <h3>Wedding Transport</h3>
                <p>Luxury fleet to complement<br />your special day.</p>
              </div>
            </div>

            <div className="service-card">
              <div className="service-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18"></path><path d="M5 21V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14"></path><path d="M9 21V11h6v10"></path><path d="M9 7h1"></path><path d="M14 7h1"></path><path d="M9 15h1"></path><path d="M14 15h1"></path></svg>
              </div>
              <div className="service-content">
                <h3>Corporate Travel</h3>
                <p>Productivity-focused interiors<br />for teams on the go.</p>
              </div>
            </div>

            <div className="service-card">
              <div className="service-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
              </div>
              <div className="service-content">
                <h3>Group Tours</h3>
                <p>Curated sightseeing with<br />knowledgeable crew.</p>
              </div>
            </div>

            <div className="service-card">
              <div className="service-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
              </div>
              <div className="service-content">
                <h3>School Trips</h3>
                <p>Safety-first transportation for<br />educational excursions.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pricing-section">
        <div className="app-container pricing-container">
          <div className="pricing-box">
            <h2>Bus Hire Charges for Outstation Trips</h2>
            <p>Bus rental cost depends on:</p>
            <div className="pricing-tags">
              <span className="pricing-tag">Distance(Per km rate)</span>
              <span className="pricing-tag">Number of travel days</span>
              <span className="pricing-tag">Type of bus (Volvo / AC / Mini Bus)</span>
              <span className="pricing-tag">Toll, parking &amp; driver allowance</span>
            </div>
          </div>
        </div>
      </div>
      <div className="why-choose-section">
        <div className="app-container why-choose-container">
          <div className="why-choose-left">
            <div className="elite-label">Elite Experience</div>
            <h2>Why Choose ANT Travels ?</h2>

            <div className="trust-box">
              <div className="trust-avatars">
                <img className="trust-avatar" src="https://i.pravatar.cc/100?img=33" alt="user" />
                <img className="trust-avatar" src="https://i.pravatar.cc/100?img=47" alt="user" />
                <div className="trust-avatar trust-more">10K+</div>
              </div>
              <div>
                <div className="trust-text-main">Trusted by 10,000+</div>
                <div className="trust-text-sub">Travelers across India</div>
              </div>
            </div>
          </div>

          <div className="why-choose-right">
            <div className="why-feature-item">
              <div className="why-feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17h10"></path><path d="M6 17v2"></path><path d="M18 17v2"></path><path d="M19 17h1a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1"></path><path d="M2 12h20"></path><path d="M7 7v10"></path><path d="M17 7v10"></path></svg>
              </div>
              <div className="why-feature-text">
                <h4>Elite Fleet</h4>
                <p>Volvo &amp; Bharat Benz Luxury Coaches</p>
              </div>
            </div>

            <div className="why-feature-item">
              <div className="why-feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"></rect><path d="M7 8h10"></path><path d="M10 12h4"></path><path d="M10 16h4"></path></svg>
              </div>
              <div className="why-feature-text">
                <h4>Professional Chauffeurs</h4>
                <p>Trained, courteous &amp; experienced</p>
              </div>
            </div>

            <div className="why-feature-item">
              <div className="why-feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </div>
              <div className="why-feature-text">
                <h4>On Time Pickup</h4>
                <p>NCR, Hotels, Airports &amp; Stations</p>
              </div>
            </div>

            <div className="why-feature-item">
              <div className="why-feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 21v-7"></path><path d="M9 21v-10"></path><path d="M14 21v-4"></path><path d="M19 21v-13"></path><path d="M4 14l15-6"></path></svg>
              </div>
              <div className="why-feature-text">
                <h4>Supreme Comfort</h4>
                <p>Pushback seats with extra<br />legroom</p>
              </div>
            </div>

            <div className="why-feature-item">
              <div className="why-feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>
              </div>
              <div className="why-feature-text">
                <h4>Hygiene Assured</h4>
                <p>Fully sanitized after every ride</p>
              </div>
            </div>

            <div className="why-feature-item">
              <div className="why-feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
              </div>
              <div className="why-feature-text">
                <h4>Best Value</h4>
                <p>Perfect for corporate &amp; group travel</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="contact-section">
        <div className="app-container contact-container">
          <div className="contact-card-container">
            <div className="contact-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              24X7 AVAILABLE
            </div>
            <h2>24&times;7 Bus Booking in Delhi NCR<br />Contact ANT Travels</h2>
            <p className="contact-subtext">Need instant booking for bus hire in Delhi NCR? Contact us now for quick response and best pricing.</p>

            <div className="contact-methods">
              <div className="contact-method-card">
                <div className="method-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>
                </div>
                <div className="method-details">
                  <div className="method-label">TOLL-FREE SUPPORT</div>
                  <div className="method-value">1800-1027-408</div>
                </div>
              </div>

              <div className="contact-method-card">
                <div className="method-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                </div>
                <div className="method-details">
                  <div className="method-label">WHATSAPP BOOKING</div>
                  <div className="method-value">9811992209, 9811992203</div>
                </div>
              </div>

              <div className="contact-method-card">
                <div className="method-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"></path></svg>
                </div>
                <div className="method-details">
                  <div className="method-label">EMAIL</div>
                  <div className="method-value">booking@anttravels.com</div>
                </div>
              </div>
            </div>

            <div className="contact-actions">
              <button className="btn-solid" onClick={() => document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth' })}>
                BOOK NOW
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </button>
              <button className="btn-outline" onClick={() => window.open('https://wa.me/919811992209', '_blank')}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                CHAT ON WHATSAPP
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="destinations-section" id="popular-destinations">
        <div className="app-container destinations-container">
          <div className="destinations-header">
            <div className="destinations-title-box">
              <h2>Bus Rental Popular Destination</h2>
              <p>Top destinations frequently chosen for Bus rentals</p>
            </div>
            <button className="btn-explore" onClick={() => document.getElementById('quick-links')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore All Routes
            </button>
          </div>

          <div className="destinations-grid">
            {/* Card 1 */}
            <div className="destination-card">
              <div className="dest-image-wrapper">
                <img className="dest-image" src="https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&q=80&w=800" alt="Hawa Mahal Jaipur" />
              </div>
              <div className="dest-content">
                <div className="dest-title">Delhi to Jaipur Bus Rental</div>
                <div className="dest-duration">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  2 Days / 1 Night
                </div>
                <hr className="dest-divider" />
                <div className="dest-footer">
                  <div>
                    <div className="dest-price-label">STARTS FROM</div>
                    <div className="dest-price-value">₹18,000</div>
                  </div>
                  <button className="btn-view-buses" onClick={() => handleBookNow('Jaipur')}>
                    View Buses
                  </button>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="destination-card">
              <div className="dest-image-wrapper">
                <img className="dest-image" src="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=800" alt="Agra" />
              </div>
              <div className="dest-content">
                <div className="dest-title">Delhi to Agra Bus Rental</div>
                <div className="dest-duration">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  1 Day Trip
                </div>
                <hr className="dest-divider" />
                <div className="dest-footer">
                  <div>
                    <div className="dest-price-label">STARTS FROM</div>
                    <div className="dest-price-value">₹12,000</div>
                  </div>
                  <button className="btn-view-buses" onClick={() => handleBookNow('Agra')}>
                    View Buses
                  </button>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="destination-card">
              <div className="dest-image-wrapper">
                <img className="dest-image" src="https://images.unsplash.com/photo-1595658658481-d53d3f999875?auto=format&fit=crop&q=80&w=800" alt="Chandigarh" />
              </div>
              <div className="dest-content">
                <div className="dest-title">Delhi to Chandigarh Bus Rental</div>
                <div className="dest-duration">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  2 Days / 1 Night
                </div>
                <hr className="dest-divider" />
                <div className="dest-footer">
                  <div>
                    <div className="dest-price-label">STARTS FROM</div>
                    <div className="dest-price-value">₹15,000</div>
                  </div>
                  <button className="btn-view-buses" onClick={() => handleBookNow('Chandigarh')}>
                    View Buses
                  </button>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="destination-card">
              <div className="dest-image-wrapper">
                <img className="dest-image" src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=800" alt="Manali" />
              </div>
              <div className="dest-content">
                <div className="dest-title">Delhi to Manali Bus Rental</div>
                <div className="dest-duration">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  4 Days / 3 Nights
                </div>
                <hr className="dest-divider" />
                <div className="dest-footer">
                  <div>
                    <div className="dest-price-label">STARTS FROM</div>
                    <div className="dest-price-value">₹45,000</div>
                  </div>
                  <button className="btn-view-buses" onClick={() => handleBookNow('Manali')}>
                    View Buses
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="testimonials-section">
        <div className="app-container">
          <div className="testimonials-header">
            <h2>Traveler Stories</h2>
            <p>Every trip has a story, read them here.</p>
          </div>

          <div className="testimonials-grid">
            {[1, 2, 3].map((i) => (
              <div className="testimonial-card" key={i}>
                <div className="testimonial-stars">★★★★★</div>
                <p className="testimonial-text">
                  "The easiest booking experience I've ever had. The sleeper bus from Delhi was super clean and arrived on time!"
                </p>
                <div className="testimonial-user">
                  <img className="user-avatar" src={`https://i.pravatar.cc/100?img=${10 + i}`} alt="user" />
                  <div>
                    <div className="user-name">Ankit Sharma</div>
                    <div className="user-verify">Verified on Google</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="related-bus-section">
        <div className="app-container">
          <div className="related-header">
            <h2>Related Bus</h2>
            <p>Similar Options You May Like</p>
          </div>

          <div className="related-bus-grid">
            <div className="bus-card">
              <img 
                className="bus-card-image" 
                src="/bus-image.png" 
                alt="21 Seater Bus" 
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=600&h=400';
                }} 
              />
              <div className="bus-card-content">
                <div className="bus-card-title">21 Seater (2+1) AC Deluxe Coach</div>
                <div className="bus-tags">
                  <span className="bus-tag">💺 21 Seats</span>
                  <span className="bus-tag">❄️ AC</span>
                  <span className="bus-tag">🧳 30 Luggage</span>
                  <span className="bus-tag">💧 Water Bottle</span>
                </div>
                <p className="bus-description">
                  Compact & comfortable 21-seater coach ideal for small groups and wedding guests.
                </p>
                <div className="bus-pricing-info">
                  <div className="price-line">
                    Local (8hr/80km) - <span className="bold-green">₹12,000</span>
                  </div>
                  <div className="price-line">
                    Outstation (min 250km) - <span className="bold-green">₹45/km</span>
                  </div>
                </div>
                <div className="bus-card-actions">
                  <button className="btn-card-outline" onClick={() => handleBookNow('21 Seater')}>
                    View Details
                  </button>
                  <button className="btn-card-solid" onClick={() => handleBookNow('21 Seater')}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>

            <div className="bus-card">
              <img 
                className="bus-card-image" 
                src="/bus-image.png" 
                alt="27 Seater Bus" 
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=600&h=400';
                }} 
              />
              <div className="bus-card-content">
                <div className="bus-card-title">27 Seater (2+2) AC Deluxe Coach</div>
                <div className="bus-tags">
                  <span className="bus-tag">💺 27 Seats</span>
                  <span className="bus-tag">❄️ AC</span>
                  <span className="bus-tag">🧳 40 Luggage</span>
                  <span className="bus-tag">🎥 LED TV</span>
                </div>
                <p className="bus-description">
                  Mid-size luxury coach with ample legroom, perfect for corporate events and school trips.
                </p>
                <div className="bus-pricing-info">
                  <div className="price-line">
                    Local (8hr/80km) - <span className="bold-green">₹14,000</span>
                  </div>
                  <div className="price-line">
                    Outstation (min 250km) - <span className="bold-green">₹55/km</span>
                  </div>
                </div>
                <div className="bus-card-actions">
                  <button className="btn-card-outline" onClick={() => handleBookNow('27 Seater')}>
                    View Details
                  </button>
                  <button className="btn-card-solid" onClick={() => handleBookNow('27 Seater')}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>

            <div className="bus-card">
              <img 
                className="bus-card-image" 
                src="/bus-image.png" 
                alt="41 Seater Bus" 
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=600&h=400';
                }} 
              />
              <div className="bus-card-content">
                <div className="bus-card-title">41 Seater (2+2) AC Deluxe Coach</div>
                <div className="bus-tags">
                  <span className="bus-tag">💺 41 Seats</span>
                  <span className="bus-tag">❄️ AC</span>
                  <span className="bus-tag">🧳 Large</span>
                  <span className="bus-tag">🎵 Music</span>
                </div>
                <p className="bus-description">
                  Spacious 41-seater coach designed for large group tours and long-distance travel.
                </p>
                <div className="bus-pricing-info">
                  <div className="price-line">
                    Local (8hr/80km) - <span className="bold-green">₹18,000</span>
                  </div>
                  <div className="price-line">
                    Outstation (min 250km) - <span className="bold-green">₹65/km</span>
                  </div>
                </div>
                <div className="bus-card-actions">
                  <button className="btn-card-outline" onClick={() => handleBookNow('41 Seater')}>
                    View Details
                  </button>
                  <button className="btn-card-solid" onClick={() => handleBookNow('41 Seater')}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>

            <div className="bus-card">
              <img 
                className="bus-card-image" 
                src="/bus-image.png" 
                alt="Volvo Bus" 
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=600&h=400';
                }} 
              />
              <div className="bus-card-content">
                <div className="bus-card-title">Volvo 45 Seater (2+2) AC Luxury</div>
                <div className="bus-tags">
                  <span className="bus-tag">💺 45 Seats</span>
                  <span className="bus-tag">❄️ Dual AC</span>
                  <span className="bus-tag">🛏️ Recliner</span>
                  <span className="bus-tag">🚿 Washroom</span>
                </div>
                <p className="bus-description">
                  Premium Volvo luxury coach with air-suspension and reclining seats for ultimate comfort.
                </p>
                <div className="bus-pricing-info">
                  <div className="price-line">
                    Local (8hr/80km) - <span className="bold-green">₹28,000</span>
                  </div>
                  <div className="price-line">
                    Outstation (min 250km) - <span className="bold-green">₹110/km</span>
                  </div>
                </div>
                <div className="bus-card-actions">
                  <button className="btn-card-outline" onClick={() => handleBookNow('Volvo')}>
                    View Details
                  </button>
                  <button className="btn-card-solid" onClick={() => handleBookNow('Volvo')}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="quick-links-section" id="quick-links">
      <div className="app-container">
        <div className="quick-links-header">
          <span>QUICK TRAVEL LINKS</span>
          <h2>Explore Destination</h2>
        </div>

        <div className="quick-links-tabs">
          <div 
            className={`link-pill ${activeTab === 'pilgrimage' ? 'active' : ''}`}
            onClick={() => setActiveTab('pilgrimage')}
          >
            Pilgrimage Tours
          </div>
          <div 
            className={`link-pill ${activeTab === 'hill' ? 'active' : ''}`}
            onClick={() => setActiveTab('hill')}
          >
            Hill Station Tours
          </div>
          <div 
            className={`link-pill ${activeTab === 'rajasthan' ? 'active' : ''}`}
            onClick={() => setActiveTab('rajasthan')}
          >
            Rajasthan Tours
          </div>
          <div 
            className={`link-pill ${activeTab === 'corporate' ? 'active' : ''}`}
            onClick={() => setActiveTab('corporate')}
          >
            Corporate & Event Rentals
          </div>
        </div>

        <div className="links-grid">
          <div className={`links-column ${activeTab === 'pilgrimage' ? 'focused' : ''}`}>
            <ul className="links-list">
              <li onClick={() => handleBookNow('Ayodhya')}>Delhi to Ayodhya Bus Rental</li>
              <li onClick={() => handleBookNow('Varanasi')}>Delhi to Varanasi Bus Rental</li>
              <li onClick={() => handleBookNow('Prayagraj')}>Delhi to Prayagraj Bus Rental</li>
              <li onClick={() => handleBookNow('Ujjain')}>Delhi to Ujjain Bus Rental</li>
              <li onClick={() => handleBookNow('Chitrakoot')}>Delhi to Chitrakoot Bus Rental</li>
              <li onClick={() => handleBookNow('Khatu Shyam')}>Delhi to Khatu Shyam Bus Rental</li>
              <li onClick={() => handleBookNow('Salasar Balaji')}>Delhi to Salasar Balaji Bus Rental</li>
              <li onClick={() => handleBookNow('Vaishno Devi')}>Delhi to Vaishno Devi Bus Rental</li>
            </ul>
          </div>
          
          <div className={`links-column ${activeTab === 'hill' ? 'focused' : ''}`}>
            <ul className="links-list">
              <li onClick={() => handleBookNow('Manali')}>Delhi to Manali Bus Rental</li>
              <li onClick={() => handleBookNow('Shimla')}>Delhi to Shimla Bus Rental</li>
              <li onClick={() => handleBookNow('Mussoorie')}>Delhi to Mussoorie Bus Rental</li>
              <li onClick={() => handleBookNow('Nainital')}>Delhi to Nainital Bus Rental</li>
              <li onClick={() => handleBookNow('Ranikhet')}>Delhi to Ranikhet Bus Rental</li>
              <li onClick={() => handleBookNow('Jim Corbett')}>Delhi to Jim Corbett Bus Rental</li>
              <li onClick={() => handleBookNow('Dehradun')}>Delhi to Dehradun Bus Rental</li>
              <li onClick={() => handleBookNow('Srinagar')}>Delhi to Srinagar Bus Rental</li>
            </ul>
          </div>

          <div className={`links-column ${activeTab === 'rajasthan' ? 'focused' : ''}`}>
            <ul className="links-list">
              <li onClick={() => handleBookNow('Jaipur')}>Delhi to Jaipur Bus Rental</li>
              <li onClick={() => handleBookNow('Jodhpur')}>Delhi to Jodhpur Bus Rental</li>
              <li onClick={() => handleBookNow('Udaipur')}>Delhi to Udaipur Bus Rental</li>
              <li onClick={() => handleBookNow('Jaisalmer')}>Delhi to Jaisalmer Bus Rental</li>
              <li onClick={() => handleBookNow('Bikaner')}>Delhi to Bikaner Bus Rental</li>
              <li onClick={() => handleBookNow('Pushkar')}>Delhi to Pushkar Bus Rental</li>
              <li onClick={() => handleBookNow('Mount Abu')}>Delhi to Mount Abu Bus Rental</li>
              <li onClick={() => handleBookNow('Orchha')}>Delhi to Orchha Bus Rental</li>
            </ul>
          </div>

          <div className={`links-column ${activeTab === 'corporate' ? 'focused' : ''}`}>
            <ul className="links-list">
              <li onClick={() => handleBookNow('Corporate Event')}>Bus Rental for Corporate Events</li>
              <li onClick={() => handleBookNow('Wedding')}>Wedding Bus Rental Service</li>
              <li onClick={() => handleBookNow('School Trip')}>School / College Trip Bus Hire</li>
              <li onClick={() => handleBookNow('Airport Transfer')}>Airport / Station Transfer</li>
              <li onClick={() => handleBookNow('Group Tour')}>Outstation Group Tours Bus Rental</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="silhouette-overlay"></div>
    </div>
    <footer className="footer">
      <div className="app-container">
        <div className="footer-top">
          <div className="footer-col">
            <div className="footer-logo-wrapper">
              <div className="footer-logo-main">ANT</div>
              <div className="footer-logo-sub">
                <div className="line"></div>
                <span>TOURIST</span>
                <div className="line"></div>
              </div>
            </div>
            <p className="footer-desc">
              We are one of the oldest Transport Service providers based in ANT Travels and have been in the business for now over ten years.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-icon insta">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="social-icon fb">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="social-icon yt">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
              </a>
              <a href="#" className="social-icon x">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul className="footer-links">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Online Payment</a></li>
              <li><a href="#">FeedBack</a></li>
              <li><a href="#">Disclaimer</a></li>
              <li><a href="#">Travel Tips</a></li>
              <li><a href="#">Site Map</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Our Services</h4>
            <ul className="footer-links">
              <li><a href="#">Rent Bus</a></li>
              <li><a href="#">Rent Car</a></li>
              <li><a href="#">Rent Traveller / Mini Van</a></li>
              <li><a href="#">Book Bus Ticket</a></li>
              <li><a href="#">Popular Destination</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Book a Car</h4>
            <ul className="footer-links">
              <li><a href="#">Swift Dzire Car Hire</a></li>
              <li><a href="#">Hyundai Aura Car Hire</a></li>
              <li><a href="#">Innova Crysta Car Hire</a></li>
              <li><a href="#">Honda City Car Hire</a></li>
              <li><a href="#">Toyota Fortuner Car Hire</a></li>
              <li><a href="#">Ertica Car Hire</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Coach Hire</h4>
            <ul className="footer-links">
              <li><a href="#">Mini Bus Hire</a></li>
              <li><a href="#">Bus Hire for Local City Tour</a></li>
              <li><a href="#">Bus Hire for Airport Transfer</a></li>
              <li><a href="#">Bus Hire for Outstation</a></li>
              <li><a href="#">Bus Hire for Wedding</a></li>
              <li><a href="#">Bus Hire for Chardham Yatra</a></li>
              <li><a href="#">Bus Hire for Corporate Event</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="app-container footer-bottom-container">
          <div className="copyright">
            © 2026 ANT TRAVEL PRIVATE LTD. ALL RIGHTS RESERVED.
          </div>
          <div className="footer-bottom-links">
            <a href="#">PRIVACY POLICY</a>
            <a href="#">TERMS & CONDITIONS</a>
            <a href="#">REFUND POLICY & CANCELLATION</a>
          </div>
        </div>
      </div>
    </footer>
  </>
      );
}

export default App;
