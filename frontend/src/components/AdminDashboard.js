import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apartmentAPI, maintenanceAPI, paymentAPI, noticeAPI, authAPI } from '../services/api';
import './AdminDashboard.css';

function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    apartments: 0,
    residents: 0,
    maintenance: 0,
    payments: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
    loadStats();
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
        residents: 0,
        maintenance: maint.data.length,
        payments: pay.data.length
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
    <div className="admin-dashboard">
      {/* Header */}
      <div className="admin-header">
        <div className="admin-title">
          <span className="admin-icon">👨‍💼</span>
          <h1>Admin Dashboard</h1>
        </div>
        <div className="admin-user-info">
          <span>{user?.email}</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </div>

      {/* Main Content */}
      <div className="admin-main">
        {/* Welcome Section */}
        <div className="welcome-section">
          <h2>Welcome, {user?.name || 'Admin'}! 👋</h2>
          <p>Manage all aspects of your apartment complex</p>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card apartments">
            <div className="stat-icon">🏢</div>
            <div className="stat-content">
              <p className="stat-label">Total Apartments</p>
              <p className="stat-value">{stats.apartments}</p>
            </div>
          </div>

          <div className="stat-card residents">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <p className="stat-label">Total Residents</p>
              <p className="stat-value">{stats.residents}</p>
            </div>
          </div>

          <div className="stat-card maintenance">
            <div className="stat-icon">🔧</div>
            <div className="stat-content">
              <p className="stat-label">Maintenance Requests</p>
              <p className="stat-value">{stats.maintenance}</p>
            </div>
          </div>

          <div className="stat-card payments">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <p className="stat-label">Payments Tracking</p>
              <p className="stat-value">{stats.payments}</p>
            </div>
          </div>
        </div>

        {/* Admin Features */}
        <div className="admin-features">
          <h3>Admin Management Tools</h3>
          <div className="features-grid">
            <div className="feature-card" onClick={() => navigate('/manage-apartments')}>
              <span className="feature-icon">🏠</span>
              <h4>Manage Apartments</h4>
              <p>Add, edit, and manage all apartment units</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/manage-residents')}>
              <span className="feature-icon">👤</span>
              <h4>Manage Residents</h4>
              <p>Handle resident profiles and assignments</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/maintenance-requests')}>
              <span className="feature-icon">🔧</span>
              <h4>Maintenance Requests</h4>
              <p>Track and manage maintenance issues</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/payments')}>
              <span className="feature-icon">💳</span>
              <h4>Payment Management</h4>
              <p>Monitor rent and payments</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/send-notices')}>
              <span className="feature-icon">📢</span>
              <h4>Send Notices</h4>
              <p>Broadcast notices to residents</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/admin-reports')}>
              <span className="feature-icon">📊</span>
              <h4>View Reports</h4>
              <p>Generate and view system reports</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/user-accounts')}>
              <span className="feature-icon">👥</span>
              <h4>User Accounts</h4>
              <p>Create & manage admin/manager accounts</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/system-settings')}>
              <span className="feature-icon">⚙️</span>
              <h4>System Settings</h4>
              <p>Configure system parameters & preferences</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/audit-logs')}>
              <span className="feature-icon">📋</span>
              <h4>Audit Logs</h4>
              <p>View activity history & user actions</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/financial-overview')}>
              <span className="feature-icon">💹</span>
              <h4>Financial Overview</h4>
              <p>Revenue reports and payment trends</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/billing')}>
              <span className="feature-icon">📄</span>
              <h4>Billing & Invoicing</h4>
              <p>Manage invoices and billing cycles</p>
            </div>

            <div className="feature-card" onClick={() => navigate('/staff-management')}>
              <span className="feature-icon">👔</span>
              <h4>Staff Management</h4>
              <p>Manage administrative staff & roles</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
