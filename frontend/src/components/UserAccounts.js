import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './ManagementPage.css';

function UserAccounts() {
  const navigate = useNavigate();
  const [accounts, setAccounts] = useState([
    { id: 1, name: 'Admin User', email: 'admin@apt.com', role: 'Admin', status: 'Active', createdDate: '2026-01-15' },
    { id: 2, name: 'Manager One', email: 'manager1@apt.com', role: 'Manager', status: 'Active', createdDate: '2026-02-20' },
    { id: 3, name: 'Manager Two', email: 'manager2@apt.com', role: 'Manager', status: 'Inactive', createdDate: '2026-03-10' }
  ]);
  const [showForm, setShowForm] = useState(false);
  const [newAccount, setNewAccount] = useState({ name: '', email: '', role: 'Manager', status: 'Active' });

  const handleAddAccount = () => {
    if (newAccount.name && newAccount.email && newAccount.role) {
      setAccounts([...accounts, { id: accounts.length + 1, ...newAccount, createdDate: new Date().toISOString().split('T')[0] }]);
      setNewAccount({ name: '', email: '', role: 'Manager', status: 'Active' });
      setShowForm(false);
    }
  };

  return (
    <div className="page-wrapper">
      <header>
        <h2>User Accounts Management</h2>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/admin-dashboard')}>← Back to Dashboard</button>

        {!showForm ? (
          <button className="add-btn" onClick={() => setShowForm(true)}>+ Create New Account</button>
        ) : null}

        {showForm && (
          <div className="form">
            <h3>Create New User Account</h3>
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                placeholder="Enter full name"
                value={newAccount.name}
                onChange={(e) => setNewAccount({...newAccount, name: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input 
                type="email" 
                placeholder="Enter email"
                value={newAccount.email}
                onChange={(e) => setNewAccount({...newAccount, email: e.target.value})}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Role</label>
                <select value={newAccount.role} onChange={(e) => setNewAccount({...newAccount, role: e.target.value})}>
                  <option value="Admin">Admin</option>
                  <option value="Manager">Manager</option>
                </select>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select value={newAccount.status} onChange={(e) => setNewAccount({...newAccount, status: e.target.value})}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
            <button className="submit-btn" onClick={handleAddAccount}>Create Account</button>
            <button className="back-btn" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        )}

        <div className="data-container">
          <h3>System User Accounts</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ minWidth: '140px' }}>Name</th>
                <th style={{ minWidth: '160px' }}>Email</th>
                <th style={{ minWidth: '100px' }}>Role</th>
                <th style={{ minWidth: '120px' }}>Status</th>
                <th style={{ minWidth: '130px' }}>Created Date</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map(account => (
                <tr key={account.id}>
                  <td>{account.name}</td>
                  <td>{account.email}</td>
                  <td>{account.role}</td>
                  <td><span style={{ background: account.status === 'Active' ? 'rgba(76, 175, 80, 0.2)' : 'rgba(244, 67, 54, 0.2)', color: account.status === 'Active' ? '#4caf50' : '#f44336', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}>{account.status}</span></td>
                  <td>{account.createdDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default UserAccounts;
