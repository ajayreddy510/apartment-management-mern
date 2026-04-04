import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { noticeAPI } from '../services/api';
import './ManagementPage.css';

function SendNotices() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const dashboardRoute = user?.role?.toLowerCase() === 'admin' ? '/admin-dashboard' : '/manager-dashboard';
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ title: '', content: '', recipients: 'All', priority: 'Low' });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadNotices();
  }, []);

  const loadNotices = async () => {
    try {
      setLoading(true);
      const response = await noticeAPI.getAllNotices();
      setNotices(response.data || []);
    } catch (err) {
      setError('Unable to load notices.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await noticeAPI.createNotice(form);
      setSuccess('Notice posted successfully.');
      setForm({ title: '', content: '', recipients: 'All', priority: 'Low' });
      loadNotices();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post notice.');
      console.error(err);
    }
  };

  return (
    <div className="page-wrapper">
      <header>
        <h2>Post Notices</h2>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={() => navigate(dashboardRoute)}>← Back to Dashboard</button>

        <div className="data-container">
          <h3>Send an Update</h3>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          {success && <p style={{ color: '#166534' }}>{success}</p>}

          <form className="form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Title</label>
              <input name="title" value={form.title} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Content</label>
              <textarea name="content" value={form.content} onChange={handleChange} rows="4" required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Recipients</label>
                <select name="recipients" value={form.recipients} onChange={handleChange}>
                  <option>All</option>
                  <option>Residents</option>
                  <option>Managers</option>
                  <option>Admins</option>
                </select>
              </div>
              <div className="form-group">
                <label>Priority</label>
                <select name="priority" value={form.priority} onChange={handleChange}>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
            </div>
            <button className="submit-btn" type="submit">Post Notice</button>
          </form>
        </div>

        <div className="data-container" style={{ marginTop: '20px' }}>
          <h3>Recent Notices</h3>
          {loading ? (
            <div className="loading">Loading notices...</div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Recipients</th>
                  <th>Priority</th>
                  <th>Published</th>
                </tr>
              </thead>
              <tbody>
                {notices.map((notice) => (
                  <tr key={notice._id}>
                    <td>{notice.title}</td>
                    <td>{notice.recipients}</td>
                    <td>{notice.priority}</td>
                    <td>{notice.createdAt ? new Date(notice.createdAt).toLocaleDateString() : '-'}</td>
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

export default SendNotices;
