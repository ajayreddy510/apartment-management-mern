import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { maintenanceAPI } from '../services/api';
import './ManagementPage.css';

function MaintenanceRequestsPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const dashboardRoute = user?.role?.toLowerCase() === 'admin' ? '/admin-dashboard' : '/manager-dashboard';
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      setLoading(true);
      const response = await maintenanceAPI.getAllRequests();
      setRequests(response.data || []);
    } catch (err) {
      setError('Unable to load maintenance requests.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <header>
        <h2>Maintenance Tracking</h2>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={() => navigate(dashboardRoute)}>← Back to Dashboard</button>

        <div className="data-container">
          <h3>All Maintenance Requests</h3>
          {error && <p style={{ color: 'red' }}>{error}</p>}

          {loading ? (
            <div className="loading">Loading requests...</div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Apartment</th>
                  <th>Submitted</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((request) => (
                  <tr key={request._id}>
                    <td>{request.title}</td>
                    <td>{request.category}</td>
                    <td>{request.priority}</td>
                    <td>{request.status}</td>
                    <td>{request.apartmentId?.apartmentNumber || 'N/A'}</td>
                    <td>{request.createdAt ? new Date(request.createdAt).toLocaleDateString() : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default MaintenanceRequestsPage;
