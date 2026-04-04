import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { maintenanceAPI, paymentAPI, noticeAPI, authAPI } from '../services/api';
import './ResidentDashboard.css';

function ResidentDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    requests: 0,
    payments: 0,
    notices: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        loadStats(parsedUser.id);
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

  const loadStats = async (userId) => {
    try {
      const [maint, pay, notice] = await Promise.all([
        maintenanceAPI.getRequestsByResident(userId),
        paymentAPI.getPaymentsByResident(userId),
        noticeAPI.getAllNotices()
      ]);

      setStats({
        requests: Array.isArray(maint.data) ? maint.data.length : 0,
        payments: Array.isArray(pay.data) ? pay.data.filter(p => p.status === 'Pending').length : 0,
        notices: Array.isArray(notice.data) ? notice.data.length : 0
      });
    } catch (err) {
      console.error('Error loading stats:', err);
      setStats({ requests: 0, payments: 0, notices: 0 });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await authAPI.logout();
    } catch (err) {
      console.error('Error during logout:', err);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      navigate('/login');
    }
  };

  return (
    <div className="resident-dashboard">
      {/* Header */}
      <div className="resident-header">
        <div className="resident-title">
          <span className="resident-icon">🏠</span>
          <h1>Resident Portal</h1>
        </div>
        <div className="resident-user-info">
          <span>{user?.email}</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </div>

      {/* Main Content */}
      <div className="resident-main">
        {/* Welcome Section */}
        <div className="welcome-section">
          <h2>Welcome, {user?.name || 'Resident'}! 👋</h2>
          <p>Manage your requests, payments, and stay updated with notices</p>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card requests">
            <div className="stat-icon">🔧</div>
            <div className="stat-content">
              <p className="stat-label">My Requests</p>
              <p className="stat-value">{stats.requests}</p>
            </div>
          </div>

          <div className="stat-card payments">
            <div className="stat-icon">💳</div>
            <div className="stat-content">
              <p className="stat-label">Payments Due</p>
              <p className="stat-value">{stats.payments}</p>
            </div>
          </div>

          <div className="stat-card notices">
            <div className="stat-icon">📢</div>
            <div className="stat-content">
              <p className="stat-label">New Notices</p>
              <p className="stat-value">{stats.notices}</p>
            </div>
          </div>
        </div>

        {/* Resident Features */}
        <div className="resident-features">
          <h3>My Account & Services</h3>
          <div className="features-grid">
            <div className="feature-card" onClick={() => navigate('/my-requests')}>
              <span className="feature-icon">📋</span>
              <h4>My Requests</h4>
              <p>View all your maintenance requests</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/create-request')}>
              <span className="feature-icon">✉️</span>
              <h4>Create Request</h4>
              <p>Submit a new maintenance request</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/my-payments')}>
              <span className="feature-icon">💰</span>
              <h4>My Payments</h4>
              <p>View your payment history</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/notices')}>
              <span className="feature-icon">📬</span>
              <h4>Notices & Updates</h4>
              <p>Read important announcements</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/statistics')}>
              <span className="feature-icon">📊</span>
              <h4>My Statistics</h4>
              <p>View your personal statistics</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/profile')}>
              <span className="feature-icon">👤</span>
              <h4>My Profile</h4>
              <p>Manage your profile settings</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResidentDashboard;
