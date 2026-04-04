import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './ManagementPage.css';

function AuditLogs() {
  const navigate = useNavigate();
  const [logs] = useState([
    { id: 1, user: 'Admin', action: 'Login', description: 'User logged in', timestamp: '2026-04-04 10:15 AM', ipAddress: '192.168.1.100' },
    { id: 2, user: 'Manager One', action: 'Create', description: 'Created maintenance request #45', timestamp: '2026-04-04 09:45 AM', ipAddress: '192.168.1.105' },
    { id: 3, user: 'Admin', action: 'Update', description: 'Updated apartment A-101 details', timestamp: '2026-04-04 09:20 AM', ipAddress: '192.168.1.100' },
    { id: 4, user: 'Manager Two', action: 'Delete', description: 'Deleted temporary notice', timestamp: '2026-04-04 08:30 AM', ipAddress: '192.168.1.110' },
    { id: 5, user: 'Admin', action: 'Export', description: 'Exported financial report', timestamp: '2026-04-04 08:00 AM', ipAddress: '192.168.1.100' },
    { id: 6, user: 'Manager One', action: 'Login', description: 'User logged in', timestamp: '2026-04-03 03:00 PM', ipAddress: '192.168.1.105' }
  ]);
  const [filter, setFilter] = useState('');

  const filteredLogs = filter ? logs.filter(log => log.action.toLowerCase().includes(filter.toLowerCase()) || log.user.toLowerCase().includes(filter.toLowerCase())) : logs;

  const getActionColor = (action) => {
    const colors = {
      'Login': '#2196f3',
      'Create': '#4caf50',
      'Update': '#ff9800',
      'Delete': '#f44336',
      'Export': '#9c27b0'
    };
    return colors[action] || '#999';
  };

  return (
    <div className="page-wrapper">
      <header>
        <h2>Audit Logs</h2>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/admin-dashboard')}>← Back to Dashboard</button>

        <div className="form-group" style={{ marginBottom: '20px', maxWidth: '400px' }}>
          <label>Search Logs</label>
          <input 
            type="text" 
            placeholder="Search by user or action..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>

        <div className="data-container">
          <h3>System Activity Log ({filteredLogs.length} entries)</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ minWidth: '120px' }}>User</th>
                <th style={{ minWidth: '100px' }}>Action</th>
                <th style={{ minWidth: '160px' }}>Description</th>
                <th style={{ minWidth: '160px' }}>Timestamp</th>
                <th style={{ minWidth: '140px' }}>IP Address</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map(log => (
                <tr key={log.id}>
                  <td>{log.user}</td>
                  <td>
                    <span style={{
                      background: getActionColor(log.action),
                      color: '#fff',
                      padding: '4px 10px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      {log.action}
                    </span>
                  </td>
                  <td>{log.description}</td>
                  <td>{log.timestamp}</td>
                  <td style={{ fontFamily: 'monospace', fontSize: '12px' }}>{log.ipAddress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AuditLogs;
