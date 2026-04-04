import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { maintenanceAPI, paymentAPI } from '../services/api';
import './ResidentPages.css';

function ResidentStatistics() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalRequests: 0,
    completedRequests: 0,
    pendingRequests: 0,
    inProgressRequests: 0,
    totalPayments: 0,
    paidAmount: 0,
    pendingAmount: 0,
    averageResolutionTime: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [requestsByCategory, setRequestsByCategory] = useState({});
  const [requestsByPriority, setRequestsByPriority] = useState({});

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      setLoading(true);
      setError('');
      
      const maintenanceRes = await maintenanceAPI.getAllRequests();
      const paymentRes = await paymentAPI.getAllPayments();
      
      const requests = maintenanceRes.data || [];
      const payments = paymentRes.data || [];

      // Calculate maintenance statistics
      const completed = requests.filter(r => r.status === 'Completed').length;
      const pending = requests.filter(r => r.status === 'Pending').length;
      const inProgress = requests.filter(r => r.status === 'In Progress').length;

      // Calculate average resolution time (in days)
      const completedRequests = requests.filter(r => r.status === 'Completed');
      let avgTime = 0;
      if (completedRequests.length > 0) {
        const totalDays = completedRequests.reduce((sum, r) => {
          const created = new Date(r.createdAt);
          const updated = new Date(r.updatedAt);
          const days = Math.floor((updated - created) / (1000 * 60 * 60 * 24));
          return sum + days;
        }, 0);
        avgTime = Math.round(totalDays / completedRequests.length);
      }

      // Calculate payment statistics
      const paidAmount = payments.reduce((sum, p) => sum + (p.status === 'Paid' ? p.amount : 0), 0);
      const totalPaymentAmount = payments.reduce((sum, p) => sum + p.amount, 0);
      const pendingAmount = totalPaymentAmount - paidAmount;

      // Categorize requests
      const byCategory = {};
      requests.forEach(r => {
        const cat = r.category || 'Other';
        byCategory[cat] = (byCategory[cat] || 0) + 1;
      });

      // Prioritize requests
      const byPriority = {};
      requests.forEach(r => {
        const pri = r.priority || 'Normal';
        byPriority[pri] = (byPriority[pri] || 0) + 1;
      });

      setStats({
        totalRequests: requests.length,
        completedRequests: completed,
        pendingRequests: pending,
        inProgressRequests: inProgress,
        totalPayments: payments.length,
        paidAmount: paidAmount,
        pendingAmount: pendingAmount,
        averageResolutionTime: avgTime,
      });

      setRequestsByCategory(byCategory);
      setRequestsByPriority(byPriority);
    } catch (err) {
      setError('Failed to load statistics. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resident-page">
      <div className="page-header">
        <button className="back-button" onClick={() => navigate('/resident-dashboard')}>← Back</button>
        <h1>📊 My Statistics</h1>
      </div>

      {error && <div className="error-banner"><span>{error}</span><button className="retry-btn" onClick={loadStatistics}>Retry</button></div>}

      {loading ? (
        <div className="loading">Loading statistics...</div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Requests</h3>
              <p className="stat-value">{stats.totalRequests}</p>
            </div>
            <div className="stat-card">
              <h3>Completed</h3>
              <p className="stat-value" style={{ color: '#4caf50' }}>{stats.completedRequests}</p>
            </div>
            <div className="stat-card">
              <h3>In Progress</h3>
              <p className="stat-value" style={{ color: '#ff9800' }}>{stats.inProgressRequests}</p>
            </div>
            <div className="stat-card">
              <h3>Pending</h3>
              <p className="stat-value" style={{ color: '#2196f3' }}>{stats.pendingRequests}</p>
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <h3>Avg Resolution Time</h3>
              <p className="stat-value">{stats.averageResolutionTime} days</p>
            </div>
            <div className="stat-card">
              <h3>Total Payments</h3>
              <p className="stat-value">₹{stats.paidAmount.toFixed(2)}</p>
            </div>
            <div className="stat-card">
              <h3>Outstanding Payment</h3>
              <p className="stat-value" style={{ color: '#f44336' }}>₹{stats.pendingAmount.toFixed(2)}</p>
            </div>
            <div className="stat-card">
              <h3>Payment Count</h3>
              <p className="stat-value">{stats.totalPayments}</p>
            </div>
          </div>

          <div className="breakdown-section">
            <div className="breakdown-card">
              <h3>Requests by Category</h3>
              <ul>
                {Object.entries(requestsByCategory).map(([category, count]) => (
                  <li key={category}>
                    <span>{category}</span>
                    <span className="count">{count}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="breakdown-card">
              <h3>Requests by Priority</h3>
              <ul>
                {Object.entries(requestsByPriority).map(([priority, count]) => (
                  <li key={priority}>
                    <span>{priority}</span>
                    <span className="count">{count}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="completion-rate">
            <h3>Completion Rate</h3>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: stats.totalRequests > 0 ? `${(stats.completedRequests / stats.totalRequests) * 100}%` : '0%' }}
              ></div>
            </div>
            <p>{stats.totalRequests > 0 ? Math.round((stats.completedRequests / stats.totalRequests) * 100) : 0}% Completed</p>
          </div>
        </>
      )}
    </div>
  );
}

export default ResidentStatistics;
