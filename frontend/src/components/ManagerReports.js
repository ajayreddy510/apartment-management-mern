import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { maintenanceAPI, paymentAPI, noticeAPI, apartmentAPI, residentAPI } from '../services/api';
import './ManagementPage.css';

function ManagerReports() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const dashboardRoute = user?.role?.toLowerCase() === 'admin' ? '/admin-dashboard' : '/manager-dashboard';
  const [stats, setStats] = useState({ apartments: 0, requests: 0, payments: 0, notices: 0, residents: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      setLoading(true);
      const [apts, reqs, pays, notes, residents] = await Promise.all([
        apartmentAPI.getAllApartments(),
        maintenanceAPI.getAllRequests(),
        paymentAPI.getAllPayments(),
        noticeAPI.getAllNotices(),
        residentAPI.getAllResidents()
      ]);

      setStats({
        apartments: apts.data.length,
        requests: reqs.data.length,
        payments: pays.data.length,
        notices: notes.data.length,
        residents: residents.data.length
      });
    } catch (err) {
      setError('Failed to load report stats.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <header>
        <h2>Manager Reports</h2>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={() => navigate(dashboardRoute)}>← Back to Dashboard</button>

        <div className="data-container">
          <h3>Current Metrics</h3>
          {error && <p style={{ color: 'red' }}>{error}</p>}

          {loading ? (
            <div className="loading">Loading report data...</div>
          ) : (
            <div style={{ display: 'grid', gap: '20px' }}>
              <div className="data-container">
                <h4>Apartment Inventory</h4>
                <p>{stats.apartments} apartments tracked</p>
              </div>
              <div className="data-container">
                <h4>Maintenance Requests</h4>
                <p>{stats.requests} active requests</p>
              </div>
              <div className="data-container">
                <h4>Payments</h4>
                <p>{stats.payments} payment records</p>
              </div>
              <div className="data-container">
                <h4>Notices</h4>
                <p>{stats.notices} published notices</p>
              </div>
              <div className="data-container">
                <h4>Residents</h4>
                <p>{stats.residents} residents in system</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ManagerReports;
