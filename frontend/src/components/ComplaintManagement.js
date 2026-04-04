import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './ManagementPage.css';

function ComplaintManagement() {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([
    { id: 1, residentName: 'Alice Johnson', apartment: 'A-101', complaint: 'Leaky kitchen faucet', date: '2026-04-03', status: 'Open' },
    { id: 2, residentName: 'Bob Smith', apartment: 'B-205', complaint: 'Noisy neighbors', date: '2026-04-02', status: 'In Progress' },
    { id: 3, residentName: 'Carol White', apartment: 'C-310', complaint: 'Broken air conditioner', date: '2026-04-01', status: 'Resolved' }
  ]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [newStatus, setNewStatus] = useState('');

  const handleStatusUpdate = (id) => {
    if (newStatus) {
      setComplaints(complaints.map(c => c.id === id ? {...c, status: newStatus} : c));
      setSelectedComplaint(null);
      setNewStatus('');
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Open': return '#ffb347';
      case 'In Progress': return '#ff9f00';
      case 'Resolved': return '#4caf50';
      default: return '#999';
    }
  };

  return (
    <div className="page-wrapper">
      <header>
        <h2>Complaint Management</h2>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/manager-dashboard')}>← Back to Dashboard</button>

        <div className="data-container">
          <h3>Resident Complaints</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ minWidth: '130px' }}>Resident</th>
                <th style={{ minWidth: '110px' }}>Apartment</th>
                <th style={{ minWidth: '150px' }}>Complaint</th>
                <th style={{ minWidth: '140px' }}>Date Received</th>
                <th style={{ minWidth: '100px' }}>Status</th>
                <th style={{ minWidth: '100px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map(complaint => (
                <tr key={complaint.id}>
                  <td>{complaint.residentName}</td>
                  <td>{complaint.apartment}</td>
                  <td>{complaint.complaint}</td>
                  <td>{complaint.date}</td>
                  <td>
                    <span style={{
                      background: getStatusColor(complaint.status),
                      color: '#000',
                      padding: '6px 12px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      {complaint.status}
                    </span>
                  </td>
                  <td>
                    <button 
                      className="submit-btn"
                      style={{ padding: '6px 12px', fontSize: '12px' }}
                      onClick={() => {
                        setSelectedComplaint(complaint.id);
                        setNewStatus(complaint.status);
                      }}
                    >
                      Update
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selectedComplaint && (
          <div className="form">
            <h3>Update Complaint Status</h3>
            <div className="form-group">
              <label>New Status</label>
              <select value={newStatus} onChange={(e) => setNewStatus(e.target.value)}>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
            <button className="submit-btn" onClick={() => handleStatusUpdate(selectedComplaint)}>Update Status</button>
            <button className="back-btn" onClick={() => setSelectedComplaint(null)}>Cancel</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ComplaintManagement;
