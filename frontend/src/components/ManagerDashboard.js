import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apartmentAPI, maintenanceAPI, paymentAPI, noticeAPI, authAPI } from '../services/api';
import './ManagerDashboard.css';

function ManagerDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    apartments: 0,
    maintenance: 0,
    payments: 0,
    notices: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserAndStats = async () => {
      const userData = localStorage.getItem('user');
      if (userData) {
        try {
          setUser(JSON.parse(userData));
        } catch (error) {
          console.error('Invalid stored user data. Clearing storage.', error);
          localStorage.removeItem('user');
          localStorage.removeItem('token');
        }
      }

      try {
        const profileResponse = await authAPI.getProfile();
        if (profileResponse?.data) {
          setUser(profileResponse.data);
          localStorage.setItem('user', JSON.stringify(profileResponse.data));
        }
      } catch (error) {
        console.warn('Unable to refresh profile data on manager dashboard mount.', error);
      }

      await loadStats();
    };

    loadUserAndStats();
  }, []);

  const loadStats = async () => {
    try {
      const [apts, maint, pay, notice] = await Promise.all([
        apartmentAPI.getAllApartments(),
        maintenanceAPI.getAllRequests(),
        paymentAPI.getAllPayments(),
        noticeAPI.getAllNotices()
      ]);

      setStats({
        apartments: apts.data.length,
        maintenance: maint.data.length,
        payments: pay.data.length,
        notices: notice.data.length
      });
    } catch (err) {
      console.error('Error loading stats:', err);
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
    <div className="manager-dashboard">
      {/* Header */}
      <div className="manager-header">
        <div className="manager-title">
          <span className="manager-icon">📋</span>
          <h1>Manager Dashboard</h1>
        </div>
        <div className="manager-user-info">
          <span>{user?.email}</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </div>

      {/* Main Content */}
      <div className="manager-main">
        {/* Welcome Section */}
        <div className="welcome-section">
          <h2>Welcome, {user?.name || 'Manager'}! 👋</h2>
          <p>Oversee apartments, residents, and maintenance operations</p>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card apartments">
            <div className="stat-icon">🏢</div>
            <div className="stat-content">
              <p className="stat-label">Apartments</p>
              <p className="stat-value">{stats.apartments}</p>
            </div>
          </div>

          <div className="stat-card maintenance">
            <div className="stat-icon">🔧</div>
            <div className="stat-content">
              <p className="stat-label">Maintenance Issues</p>
              <p className="stat-value">{stats.maintenance}</p>
            </div>
          </div>

          <div className="stat-card payments">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <p className="stat-label">Pending Payments</p>
              <p className="stat-value">{stats.payments}</p>
            </div>
          </div>

          <div className="stat-card notices">
            <div className="stat-icon">📢</div>
            <div className="stat-content">
              <p className="stat-label">Active Notices</p>
              <p className="stat-value">{stats.notices}</p>
            </div>
          </div>
        </div>

        {/* Manager Features */}
        <div className="manager-features">
          <h3>Manager Tools & Controls</h3>
          <div className="features-grid">
            <div className="feature-card" onClick={() => navigate('/manage-apartments')}>
              <span className="feature-icon">🏠</span>
              <h4>Apartment Management</h4>
              <p>View and manage apartment details</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/manage-residents')}>
              <span className="feature-icon">👥</span>
              <h4>Resident Management</h4>
              <p>Monitor resident information</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/maintenance-requests')}>
              <span className="feature-icon">🔧</span>
              <h4>Maintenance Tracking</h4>
              <p>Track maintenance assignments</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/payments')}>
              <span className="feature-icon">💳</span>
              <h4>Payment Records</h4>
              <p>View payment history</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/send-notices')}>
              <span className="feature-icon">📧</span>
              <h4>Post Notices</h4>
              <p>Send updates to residents</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/manager-reports')}>
              <span className="feature-icon">📊</span>
              <h4>Manager Reports</h4>
              <p>View operational reports</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/staff-scheduling')}>
              <span className="feature-icon">📅</span>
              <h4>Staff Scheduling</h4>
              <p>Schedule maintenance & support staff</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/visitor-logs')}>
              <span className="feature-icon">🚪</span>
              <h4>Visitor Management</h4>
              <p>Track entry logs and visitor passes</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/inventory')}>
              <span className="feature-icon">📦</span>
              <h4>Inventory Management</h4>
              <p>Manage supplies and equipment</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/complaints')}>
              <span className="feature-icon">⚠️</span>
              <h4>Complaint Management</h4>
              <p>Track and resolve resident complaints</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/property-budget')}>
              <span className="feature-icon">💰</span>
              <h4>Property Budget</h4>
              <p>Track budget and expenses</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/emergency-contacts')}>
              <span className="feature-icon">📞</span>
              <h4>Emergency Contacts</h4>
              <p>Manage emergency contact info</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ManagerDashboard;
