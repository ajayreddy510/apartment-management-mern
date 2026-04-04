import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './ResidentPages.css';

function ResidentProfile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    apartment: '',
  });
  const [loginHistory, setLoginHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    loadProfile();
    loadLoginHistory();
  }, []);

  const loadProfile = async () => {
    try {
      setError('');
      const response = await authAPI.getProfile();
      setProfile(response.data);
      setFormData(response.data);
    } catch (err) {
      setError('Failed to load profile. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadLoginHistory = async () => {
    try {
      const response = await authAPI.getLoginHistory();
      setLoginHistory(response.data?.slice(0, 5) || []);
    } catch (err) {
      console.error('Failed to load login history:', err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSaveProfile = async () => {
    try {
      setError('');
      setSuccess('');
      await authAPI.updateProfile(formData);
      setProfile(formData);
      setEditing(false);
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to update profile');
      console.error(err);
    }
  };

  const handleCancel = () => {
    setFormData(profile);
    setEditing(false);
  };

  const getSessionDuration = (login) => {
    if (!login.sessionDuration) return 'Active';
    const minutes = Math.floor(login.sessionDuration / 60);
    const hours = Math.floor(minutes / 60);
    if (hours > 0) return `${hours}h ${minutes % 60}m`;
    return `${minutes}m`;
  };

  return (
    <div className="resident-page">
      <div className="page-header">
        <button className="back-button" onClick={() => navigate('/resident-dashboard')}>← Back</button>
        <h1>👤 My Profile</h1>
      </div>

      {error && <div className="error-banner"><span>{error}</span></div>}
      {success && <div className="success-banner">{success}</div>}

      {loading ? (
        <div className="loading">Loading profile...</div>
      ) : (
        <>
          <div className="profile-section">
            <h2>Personal Information</h2>
            {editing ? (
              <div className="profile-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name || ''}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Email (Read-only)</label>
                  <input
                    type="email"
                    value={formData.email || ''}
                    disabled
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone || ''}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Role (Read-only)</label>
                  <input
                    type="text"
                    value={formData.role || ''}
                    disabled
                  />
                </div>
                <div className="form-actions">
                  <button className="btn-save" onClick={handleSaveProfile}>Save Changes</button>
                  <button className="btn-cancel" onClick={handleCancel}>Cancel</button>
                </div>
              </div>
            ) : (
              <div className="profile-display">
                <div className="profile-item">
                  <label>Full Name</label>
                  <p>{profile.name || '-'}</p>
                </div>
                <div className="profile-item">
                  <label>Email</label>
                  <p>{profile.email || '-'}</p>
                </div>
                <div className="profile-item">
                  <label>Phone</label>
                  <p>{profile.phone || 'Not provided'}</p>
                </div>
                <div className="profile-item">
                  <label>Role</label>
                  <p>{profile.role || '-'}</p>
                </div>
                <button className="btn-edit" onClick={() => setEditing(true)}>Edit Profile</button>
              </div>
            )}
          </div>

          <div className="login-history-section">
            <h2>Recent Login Activity</h2>
            {loginHistory.length === 0 ? (
              <div className="empty-state">
                <p>No login history available</p>
              </div>
            ) : (
              <div className="login-table">
                <table>
                  <thead>
                    <tr>
                      <th>Date & Time</th>
                      <th>Status</th>
                      <th>IP Address</th>
                      <th>Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loginHistory.map((record) => (
                      <tr key={record._id}>
                        <td>{new Date(record.loginTime).toLocaleString()}</td>
                        <td>
                          <span className={`status badge ${record.status === 'success' ? 'success' : 'failed'}`}>
                            {record.status === 'success' ? '✓ Success' : '✗ Failed'}
                          </span>
                        </td>
                        <td>{record.ipAddress || '-'}</td>
                        <td>{getSessionDuration(record)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default ResidentProfile;
