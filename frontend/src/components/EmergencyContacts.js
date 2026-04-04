import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './ManagementPage.css';

function EmergencyContacts() {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState([
    { id: 1, name: 'Rajesh Singh', role: 'Chief Security Officer', phone: '+91-9876543210', email: 'rajesh@secure.com', availability: 'Available' },
    { id: 2, name: 'Priya Sharma', role: 'Maintenance Head', phone: '+91-9876543211', email: 'priya@maintenance.com', availability: 'Available' },
    { id: 3, name: 'Vikram Patel', role: 'Medical Coordinator', phone: '+91-9876543212', email: 'vikram@medical.com', availability: 'On Call' },
    { id: 4, name: 'Neha Verma', role: 'Building Manager', phone: '+91-9876543213', email: 'neha@building.com', availability: 'Available' },
    { id: 5, name: 'Amit Desai', role: 'Fire Safety Officer', phone: '+91-9876543214', email: 'amit@safety.com', availability: 'Available' }
  ]);
  const [showForm, setShowForm] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', role: '', phone: '', email: '', availability: 'Available' });

  const handleAddContact = () => {
    if (newContact.name && newContact.role && newContact.phone && newContact.email) {
      setContacts([...contacts, { id: contacts.length + 1, ...newContact }]);
      setNewContact({ name: '', role: '', phone: '', email: '', availability: 'Available' });
      setShowForm(false);
    }
  };

  const handleDeleteContact = (id) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  const getAvailabilityColor = (availability) => {
    switch(availability) {
      case 'Available': return 'rgba(76, 175, 80, 0.2)';
      case 'On Call': return 'rgba(255, 193, 7, 0.2)';
      case 'Unavailable': return 'rgba(244, 67, 54, 0.2)';
      default: return 'rgba(100, 100, 100, 0.2)';
    }
  };

  const getAvailabilityTextColor = (availability) => {
    switch(availability) {
      case 'Available': return '#4caf50';
      case 'On Call': return '#ff9800';
      case 'Unavailable': return '#f44336';
      default: return '#999';
    }
  };

  const availableCount = contacts.filter(c => c.availability === 'Available').length;
  const onCallCount = contacts.filter(c => c.availability === 'On Call').length;

  return (
    <div className="page-wrapper">
      <header>
        <h2>Emergency Contacts Management</h2>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/manager-dashboard')}>← Back to Dashboard</button>

        <div className="stats-grid" style={{ marginBottom: '32px' }}>
          <div className="stat-card" style={{ background: 'rgba(76, 175, 80, 0.15)', borderColor: 'rgba(76, 175, 80, 0.3)' }}>
            <div className="stat-content">
              <p className="stat-label">Total Contacts</p>
              <p className="stat-value" style={{ color: '#4caf50' }}>{contacts.length}</p>
            </div>
          </div>

          <div className="stat-card" style={{ background: 'rgba(33, 150, 243, 0.15)', borderColor: 'rgba(33, 150, 243, 0.3)' }}>
            <div className="stat-content">
              <p className="stat-label">Available</p>
              <p className="stat-value" style={{ color: '#2196f3' }}>{availableCount}</p>
            </div>
          </div>

          <div className="stat-card" style={{ background: 'rgba(255, 152, 0, 0.15)', borderColor: 'rgba(255, 152, 0, 0.3)' }}>
            <div className="stat-content">
              <p className="stat-label">On Call</p>
              <p className="stat-value" style={{ color: '#ff9800' }}>{onCallCount}</p>
            </div>
          </div>

          <div className="stat-card" style={{ background: 'rgba(156, 39, 176, 0.15)', borderColor: 'rgba(156, 39, 176, 0.3)' }}>
            <div className="stat-content">
              <p className="stat-label">Response Time</p>
              <p className="stat-value" style={{ color: '#9c27b0' }}>5-10 min</p>
            </div>
          </div>
        </div>

        {!showForm ? (
          <button className="add-btn" onClick={() => setShowForm(true)}>+ Add Contact</button>
        ) : null}

        {showForm && (
          <div className="form">
            <h3>Add Emergency Contact</h3>
            <div className="form-group">
              <label>Contact Name</label>
              <input 
                type="text" 
                placeholder="Full name"
                value={newContact.name}
                onChange={(e) => setNewContact({...newContact, name: e.target.value})}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Role/Position</label>
                <input 
                  type="text" 
                  placeholder="e.g., Security Chief"
                  value={newContact.role}
                  onChange={(e) => setNewContact({...newContact, role: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="+91-XXXXXXXXXX"
                  value={newContact.phone}
                  onChange={(e) => setNewContact({...newContact, phone: e.target.value})}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email</label>
                <input 
                  type="email" 
                  placeholder="email@example.com"
                  value={newContact.email}
                  onChange={(e) => setNewContact({...newContact, email: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Availability</label>
                <select 
                  value={newContact.availability}
                  onChange={(e) => setNewContact({...newContact, availability: e.target.value})}
                >
                  <option>Available</option>
                  <option>On Call</option>
                  <option>Unavailable</option>
                </select>
              </div>
            </div>
            <button className="submit-btn" onClick={handleAddContact}>Add Contact</button>
            <button className="back-btn" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        )}

        <div className="data-container">
          <h3>Emergency Contacts ({contacts.length})</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ minWidth: '130px' }}>Name</th>
                <th style={{ minWidth: '150px' }}>Role</th>
                <th style={{ minWidth: '130px' }}>Phone</th>
                <th style={{ minWidth: '170px' }}>Email</th>
                <th style={{ minWidth: '110px' }}>Status</th>
                <th style={{ minWidth: '80px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map(contact => (
                <tr key={contact.id}>
                  <td>{contact.name}</td>
                  <td>{contact.role}</td>
                  <td>{contact.phone}</td>
                  <td>{contact.email}</td>
                  <td>
                    <span style={{
                      background: getAvailabilityColor(contact.availability),
                      color: getAvailabilityTextColor(contact.availability),
                      padding: '4px 10px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      {contact.availability}
                    </span>
                  </td>
                  <td>
                    <button 
                      style={{
                        background: 'rgba(244, 67, 54, 0.15)',
                        color: '#f44336',
                        border: 'none',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}
                      onClick={() => handleDeleteContact(contact.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="data-container" style={{ marginTop: '32px', background: 'rgba(156, 39, 176, 0.1)', borderLeft: '4px solid #9c27b0', padding: '20px' }}>
          <h3 style={{ marginTop: 0 }}>Quick Call Guide</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginTop: '16px' }}>
            <div style={{ background: 'rgba(244, 67, 54, 0.15)', padding: '12px', borderRadius: '6px', borderLeft: '3px solid #f44336' }}>
              <p style={{ fontWeight: '600', color: '#f44336', margin: '0 0 8px 0' }}>🔴 Emergency (Life Threat)</p>
              <p style={{ margin: '0', fontSize: '13px', color: 'rgba(255, 255, 255, 0.8)' }}>Call 911 or nearest emergency contact immediately</p>
            </div>
            <div style={{ background: 'rgba(255, 152, 0, 0.15)', padding: '12px', borderRadius: '6px', borderLeft: '3px solid #ff9800' }}>
              <p style={{ fontWeight: '600', color: '#ff9800', margin: '0 0 8px 0' }}>🟠 Urgent (On Call Needed)</p>
              <p style={{ margin: '0', fontSize: '13px', color: 'rgba(255, 255, 255, 0.8)' }}>Contact Security Chief or Maintenance Head</p>
            </div>
            <div style={{ background: 'rgba(76, 175, 80, 0.15)', padding: '12px', borderRadius: '6px', borderLeft: '3px solid #4caf50' }}>
              <p style={{ fontWeight: '600', color: '#4caf50', margin: '0 0 8px 0' }}>🟢 Normal (General Service)</p>
              <p style={{ margin: '0', fontSize: '13px', color: 'rgba(255, 255, 255, 0.8)' }}>Use available contacts during business hours</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmergencyContacts;
