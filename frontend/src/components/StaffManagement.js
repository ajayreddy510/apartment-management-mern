import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './ManagementPage.css';

function StaffManagement() {
  const navigate = useNavigate();
  const [staffList, setStaffList] = useState([
    { id: 1, name: 'John Doe', role: 'Maintenance Lead', email: 'john@apt.com', status: 'Active' },
    { id: 2, name: 'Jane Smith', role: 'Security', email: 'jane@apt.com', status: 'Active' },
    { id: 3, name: 'Mike Johnson', role: 'Cleaner', email: 'mike@apt.com', status: 'Active' }
  ]);
  const [showForm, setShowForm] = useState(false);
  const [newStaff, setNewStaff] = useState({ name: '', role: '', email: '', status: 'Active' });

  const handleAddStaff = () => {
    if (newStaff.name && newStaff.role && newStaff.email) {
      setStaffList([...staffList, { id: staffList.length + 1, ...newStaff }]);
      setNewStaff({ name: '', role: '', email: '', status: 'Active' });
      setShowForm(false);
    }
  };

  return (
    <div className="page-wrapper">
      <header>
        <h2>Staff Management</h2>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/admin-dashboard')}>← Back to Dashboard</button>

        {!showForm ? (
          <button className="add-btn" onClick={() => setShowForm(true)}>+ Add Staff Member</button>
        ) : null}

        {showForm && (
          <div className="form">
            <h3>Add New Staff Member</h3>
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                placeholder="Enter staff name"
                value={newStaff.name}
                onChange={(e) => setNewStaff({...newStaff, name: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Role</label>
              <select value={newStaff.role} onChange={(e) => setNewStaff({...newStaff, role: e.target.value})}>
                <option value="">Select Role</option>
                <option value="Maintenance Lead">Maintenance Lead</option>
                <option value="Maintenance Worker">Maintenance Worker</option>
                <option value="Security">Security</option>
                <option value="Cleaner">Cleaner</option>
                <option value="Administrator">Administrator</option>
              </select>
            </div>
            <div className="form-group">
              <label>Email</label>
              <input 
                type="email" 
                placeholder="Enter email"
                value={newStaff.email}
                onChange={(e) => setNewStaff({...newStaff, email: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select value={newStaff.status} onChange={(e) => setNewStaff({...newStaff, status: e.target.value})}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
            <button className="submit-btn" onClick={handleAddStaff}>Add Staff</button>
            <button className="back-btn" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        )}

        <div className="data-container">
          <h3>Staff Members</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ minWidth: '150px' }}>Name</th>
                <th style={{ minWidth: '150px' }}>Role</th>
                <th style={{ minWidth: '180px' }}>Email</th>
                <th style={{ minWidth: '100px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {staffList.map(staff => (
                <tr key={staff.id}>
                  <td>{staff.name}</td>
                  <td>{staff.role}</td>
                  <td>{staff.email}</td>
                  <td><span className="status">{staff.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default StaffManagement;
