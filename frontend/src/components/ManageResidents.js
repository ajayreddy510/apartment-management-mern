import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { residentAPI } from '../services/api';
import './ManagementPage.css';

function ManageResidents() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const dashboardRoute = user?.role?.toLowerCase() === 'admin' ? '/admin-dashboard' : '/manager-dashboard';
  const [residents, setResidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadResidents();
  }, []);

  const loadResidents = async () => {
    try {
      setLoading(true);
      const response = await residentAPI.getAllResidents();
      setResidents(response.data || []);
    } catch (err) {
      setError('Unable to load residents.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <header>
        <h2>Manage Residents</h2>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={() => navigate(dashboardRoute)}>← Back to Dashboard</button>

        <div className="data-container">
          <h3>Resident Directory</h3>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          {loading ? (
            <div className="loading">Loading residents...</div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Apartment</th>
                  <th>Status</th>
                  <th>Move In</th>
                </tr>
              </thead>
              <tbody>
                {residents.map((resident) => (
                  <tr key={resident._id}>
                    <td>{resident.userId?.name || 'N/A'}</td>
                    <td>{resident.userId?.email || 'N/A'}</td>
                    <td>{resident.apartmentId?.apartmentNumber || 'Unassigned'}</td>
                    <td>{resident.status}</td>
                    <td>{resident.moveInDate ? new Date(resident.moveInDate).toLocaleDateString() : '-'}</td>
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

export default ManageResidents;
