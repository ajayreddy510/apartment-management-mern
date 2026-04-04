import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './ManagementPage.css';

function SystemSettings() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    buildingName: 'Sunset Apartments',
    totalUnits: 120,
    maintenanceEmail: 'maintenance@apt.com',
    emergencyPhone: '+91-9876543210',
    maintenanceFeePercentage: 5,
    maintenanceAutoPayment: true,
    notificationEmail: true,
    backupSchedule: 'Daily'
  });
  const [editMode, setEditMode] = useState(false);

  const handleSettingChange = (key, value) => {
    setSettings({...settings, [key]: value});
  };

  const handleSave = () => {
    setEditMode(false);
  };

  return (
    <div className="page-wrapper">
      <header>
        <h2>System Settings</h2>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/admin-dashboard')}>← Back to Dashboard</button>

        {!editMode ? (
          <button className="add-btn" onClick={() => setEditMode(true)}>✎ Edit Settings</button>
        ) : null}

        {editMode && (
          <div className="form">
            <h3>System Configuration</h3>
            <div className="form-group">
              <label>Building Name</label>
              <input 
                type="text" 
                value={settings.buildingName}
                onChange={(e) => handleSettingChange('buildingName', e.target.value)}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Total Units</label>
                <input 
                  type="number" 
                  value={settings.totalUnits}
                  onChange={(e) => handleSettingChange('totalUnits', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Maintenance Fee %</label>
                <input 
                  type="number" 
                  value={settings.maintenanceFeePercentage}
                  onChange={(e) => handleSettingChange('maintenanceFeePercentage', e.target.value)}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Maintenance Email</label>
              <input 
                type="email" 
                value={settings.maintenanceEmail}
                onChange={(e) => handleSettingChange('maintenanceEmail', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Emergency Phone</label>
              <input 
                type="tel" 
                value={settings.emergencyPhone}
                onChange={(e) => handleSettingChange('emergencyPhone', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Backup Schedule</label>
              <select value={settings.backupSchedule} onChange={(e) => handleSettingChange('backupSchedule', e.target.value)}>
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '15px' }}>
              <label style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                <input 
                  type="checkbox" 
                  checked={settings.notificationEmail}
                  onChange={(e) => handleSettingChange('notificationEmail', e.target.checked)}
                  style={{ marginRight: '8px' }}
                />
                Enable Email Notifications
              </label>
              <label style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                <input 
                  type="checkbox" 
                  checked={settings.maintenanceAutoPayment}
                  onChange={(e) => handleSettingChange('maintenanceAutoPayment', e.target.checked)}
                  style={{ marginRight: '8px' }}
                />
                Auto Maintenance Payment
              </label>
            </div>
            <button className="submit-btn" onClick={handleSave}>Save Settings</button>
            <button className="back-btn" onClick={() => setEditMode(false)}>Cancel</button>
          </div>
        )}

        <div className="data-container">
          <h3>Current System Settings</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ minWidth: '180px' }}>Setting</th>
                <th style={{ minWidth: '200px' }}>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Building Name</strong></td>
                <td>{settings.buildingName}</td>
              </tr>
              <tr>
                <td><strong>Total Units</strong></td>
                <td>{settings.totalUnits}</td>
              </tr>
              <tr>
                <td><strong>Maintenance Fee</strong></td>
                <td>{settings.maintenanceFeePercentage}%</td>
              </tr>
              <tr>
                <td><strong>Maintenance Email</strong></td>
                <td>{settings.maintenanceEmail}</td>
              </tr>
              <tr>
                <td><strong>Emergency Phone</strong></td>
                <td>{settings.emergencyPhone}</td>
              </tr>
              <tr>
                <td><strong>Email Notifications</strong></td>
                <td>{settings.notificationEmail ? '✓ Enabled' : '✗ Disabled'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default SystemSettings;
