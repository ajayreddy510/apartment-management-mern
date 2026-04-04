import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './ManagementPage.css';

function VisitorManagement() {
  const navigate = useNavigate();
  const [visitors, setVisitors] = useState([
    { id: 1, visitorName: 'Rajesh Kumar', apartment: 'A-101', dateTime: '2026-04-04 10:30 AM', purposeEntry: 'Family Visit', timeOut: '11:45 AM' },
    { id: 2, visitorName: 'Priya Singh', apartment: 'B-205', dateTime: '2026-04-04 02:15 PM', purposeEntry: 'Service Visit', timeOut: '02:45 PM' },
    { id: 3, visitorName: 'Vikram Patel', apartment: 'C-310', dateTime: '2026-04-04 04:00 PM', purposeEntry: 'Meeting', timeOut: 'Still Inside' }
  ]);
  const [showForm, setShowForm] = useState(false);
  const [newVisitor, setNewVisitor] = useState({ visitorName: '', apartment: '', dateTime: '', purposeEntry: '' });

  const handleAddVisitor = () => {
    if (newVisitor.visitorName && newVisitor.apartment && newVisitor.dateTime && newVisitor.purposeEntry) {
      setVisitors([...visitors, { id: visitors.length + 1, ...newVisitor, timeOut: 'Still Inside' }]);
      setNewVisitor({ visitorName: '', apartment: '', dateTime: '', purposeEntry: '' });
      setShowForm(false);
    }
  };

  const handleCheckOut = (id) => {
    const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    setVisitors(visitors.map(v => v.id === id ? {...v, timeOut: now} : v));
  };

  return (
    <div className="page-wrapper">
      <header>
        <h2>Visitor Management</h2>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/manager-dashboard')}>← Back to Dashboard</button>

        {!showForm ? (
          <button className="add-btn" onClick={() => setShowForm(true)}>+ Register Visitor</button>
        ) : null}

        {showForm && (
          <div className="form">
            <h3>Register New Visitor</h3>
            <div className="form-group">
              <label>Visitor Name</label>
              <input 
                type="text" 
                placeholder="Full name"
                value={newVisitor.visitorName}
                onChange={(e) => setNewVisitor({...newVisitor, visitorName: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Apartment Number</label>
              <input 
                type="text" 
                placeholder="e.g., A-101"
                value={newVisitor.apartment}
                onChange={(e) => setNewVisitor({...newVisitor, apartment: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Date & Time</label>
              <input 
                type="datetime-local" 
                value={newVisitor.dateTime}
                onChange={(e) => setNewVisitor({...newVisitor, dateTime: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Purpose of Entry</label>
              <select value={newVisitor.purposeEntry} onChange={(e) => setNewVisitor({...newVisitor, purposeEntry: e.target.value})}>
                <option value="">Select Purpose</option>
                <option value="Family Visit">Family Visit</option>
                <option value="Service Visit">Service Visit</option>
                <option value="Meeting">Meeting</option>
                <option value="Delivery">Delivery</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <button className="submit-btn" onClick={handleAddVisitor}>Register Visitor</button>
            <button className="back-btn" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        )}

        <div className="data-container">
          <h3>Visitor Log</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ minWidth: '140px' }}>Visitor Name</th>
                <th style={{ minWidth: '110px' }}>Apartment</th>
                <th style={{ minWidth: '160px' }}>Entry Time</th>
                <th style={{ minWidth: '120px' }}>Purpose</th>
                <th style={{ minWidth: '120px' }}>Exit Time</th>
                <th style={{ minWidth: '100px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {visitors.map(visitor => (
                <tr key={visitor.id}>
                  <td>{visitor.visitorName}</td>
                  <td>{visitor.apartment}</td>
                  <td>{visitor.dateTime}</td>
                  <td>{visitor.purposeEntry}</td>
                  <td>{visitor.timeOut}</td>
                  <td>
                    {visitor.timeOut === 'Still Inside' && (
                      <button 
                        className="submit-btn"
                        style={{ padding: '6px 12px', fontSize: '12px' }}
                        onClick={() => handleCheckOut(visitor.id)}
                      >
                        Check Out
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default VisitorManagement;
