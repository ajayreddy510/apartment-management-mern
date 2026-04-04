import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { noticeAPI } from '../services/api';
import './ResidentPages.css';

function ResidentNotices() {
  const navigate = useNavigate();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filteredNotices, setFilteredNotices] = useState([]);
  const [priorityFilter, setPriorityFilter] = useState('All');

  useEffect(() => {
    loadNotices();
  }, []);

  useEffect(() => {
    if (priorityFilter === 'All') {
      setFilteredNotices(notices);
    } else {
      setFilteredNotices(notices.filter(n => n.priority === priorityFilter));
    }
  }, [notices, priorityFilter]);

  const loadNotices = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await noticeAPI.getAllNotices();
      const noticesList = response.data || [];
      setNotices(noticesList);
    } catch (err) {
      setError('Failed to load notices. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high': return '#f44336';
      case 'medium': return '#ff9800';
      case 'low': return '#4caf50';
      default: return '#2196f3';
    }
  };

  return (
    <div className="resident-page">
      <div className="page-header">
        <button className="back-button" onClick={() => navigate('/resident-dashboard')}>← Back</button>
        <h1>📬 Notices & Updates</h1>
      </div>

      {error && <div className="error-banner"><span>{error}</span><button className="retry-btn" onClick={loadNotices}>Retry</button></div>}

      <div className="filter-section">
        <label>Filter by Priority:</label>
        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
          <option value="All">All Notices</option>
          <option value="High">High Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="Low">Low Priority</option>
        </select>
      </div>

      {loading ? (
        <div className="loading">Loading notices...</div>
      ) : filteredNotices.length === 0 ? (
        <div className="empty-state">
          <p>No notices available at this time</p>
        </div>
      ) : (
        <div className="notices-container">
          {filteredNotices.map(notice => (
            <div key={notice._id} className="notice-card">
              <div className="notice-header">
                <h3>{notice.title}</h3>
                <span className="priority-badge" style={{ backgroundColor: getPriorityColor(notice.priority) }}>
                  {notice.priority}
                </span>
              </div>
              <p className="notice-content">{notice.content || notice.description}</p>
              <div className="notice-meta">
                <span className="date">
                  📅 {new Date(notice.createdAt).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </span>
                {notice.sendDate && (
                  <span className="sent-date">
                    Posted: {new Date(notice.sendDate).toLocaleDateString()}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="notice-stats">
        <p>Total Notices: <strong>{notices.length}</strong></p>
        <p>Showing: <strong>{filteredNotices.length}</strong></p>
      </div>
    </div>
  );
}

export default ResidentNotices;
