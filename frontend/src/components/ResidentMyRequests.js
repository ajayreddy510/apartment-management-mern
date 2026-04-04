import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { maintenanceAPI } from '../services/api';
import './ResidentPages.css';

function ResidentMyRequests() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        loadRequests(parsedUser.id);
      } catch (error) {
        console.error('Invalid stored user data. Clearing storage.', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        navigate('/login');
      }
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const loadRequests = async (userId) => {
    try {
      setLoading(true);
      const response = await maintenanceAPI.getRequestsByResident(userId);
      setRequests(response.data || []);
    } catch (err) {
      setError('Failed to load maintenance requests');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return '#4caf50';
      case 'in progress': return '#ff9800';
      case 'pending': return '#2196f3';
      default: return '#999';
    }
  };

  return (
    <div className="resident-page">
      <div className="page-header">
        <button className="back-button" onClick={() => navigate('/resident-dashboard')}>← Back</button>
        <h1>📋 My Maintenance Requests</h1>
        <button className="btn-action" onClick={() => navigate('/create-request')}>
          ➕ Submit New Request
        </button>
      </div>

      {error && <div className="error-banner"><span>{error}</span><button className="retry-btn" onClick={loadRequests}>Retry</button></div>}

      {loading ? (
        <div className="loading">Loading requests...</div>
      ) : requests.length === 0 ? (
        <div className="empty-state">
          <p>No maintenance requests yet</p>
          <button className="btn-primary" onClick={() => navigate('/create-request')}>
            Create Your First Request
          </button>
        </div>
      ) : (
        <div className="requests-grid">
          {requests.map(req => (
            <div key={req._id} className="request-card">
              <div className="card-header">
                <h3>{req.title || 'Maintenance Request'}</h3>
                <span className="status-badge" style={{ borderColor: getStatusColor(req.status), color: getStatusColor(req.status) }}>
                  {req.status || 'Pending'}
                </span>
              </div>
              <div className="card-body">
                <p><strong>Description:</strong> {req.description}</p>
                <p><strong>Category:</strong> {req.category || 'General'}</p>
                <p><strong>Priority:</strong> {req.priority || 'Normal'}</p>
                <p><strong>submitted:</strong> {new Date(req.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ResidentMyRequests;
