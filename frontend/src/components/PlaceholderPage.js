import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './ManagementPage.css';

const titleMap = {
  '/user-accounts': 'User Accounts Management',
  '/system-settings': 'System Settings',
  '/audit-logs': 'Audit Logs',
  '/financial-overview': 'Financial Overview',
  '/billing': 'Billing & Invoicing',
  '/staff-management': 'Staff Management',
  '/staff-scheduling': 'Staff Scheduling',
  '/visitor-logs': 'Visitor Management',
  '/inventory': 'Inventory Management',
  '/complaints': 'Complaint Management',
  '/property-budget': 'Property Budget',
  '/emergency-contacts': 'Emergency Contacts'
};

const PlaceholderPage = ({ title }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  const pageTitle = title || titleMap[location.pathname] || 'Page';

  const handleBackToDashboard = () => {
    const role = user?.role?.toLowerCase();
    if (role === 'admin') {
      navigate('/admin-dashboard');
    } else if (role === 'manager') {
      navigate('/manager-dashboard');
    } else {
      navigate('/resident-dashboard');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="page-wrapper">
      <header>
        <h2>{pageTitle}</h2>
        <button id="logoutBtn" onClick={handleLogout}>Logout</button>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={handleBackToDashboard}>← Back to Dashboard</button>

        <div className="data-container">
          <h3>{pageTitle}</h3>
          <p style={{ color: '#999', marginTop: '20px', fontSize: '15px' }}>
            ⏳ This feature is under development and will be available soon!
          </p>
          <p style={{ color: '#777', marginTop: '12px', fontSize: '13px' }}>
            Click "Back to Dashboard" to return to the main menu.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PlaceholderPage;
