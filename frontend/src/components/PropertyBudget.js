import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './ManagementPage.css';

function PropertyBudget() {
  const navigate = useNavigate();
  const [budgets, setBudgets] = useState([
    { id: 1, category: 'Maintenance & Repairs', allocation: 50000, spent: 32500, status: 'In Progress' },
    { id: 2, category: 'Landscaping & Grounds', allocation: 25000, spent: 18000, status: 'In Progress' },
    { id: 3, category: 'Security & Safety', allocation: 40000, spent: 40000, status: 'Completed' },
    { id: 4, category: 'Common Area Upgrades', allocation: 60000, spent: 15000, status: 'In Progress' },
    { id: 5, category: 'Utilities & Energy', allocation: 30000, spent: 28500, status: 'Completed' }
  ]);
  const [showForm, setShowForm] = useState(false);
  const [newBudget, setNewBudget] = useState({ category: '', allocation: '', spent: '', status: 'In Progress' });

  const handleAddBudget = () => {
    if (newBudget.category && newBudget.allocation && newBudget.spent !== '') {
      setBudgets([...budgets, {
        id: budgets.length + 1,
        category: newBudget.category,
        allocation: parseInt(newBudget.allocation),
        spent: parseInt(newBudget.spent),
        status: newBudget.status
      }]);
      setNewBudget({ category: '', allocation: '', spent: '', status: 'In Progress' });
      setShowForm(false);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Completed': return 'rgba(76, 175, 80, 0.2)';
      case 'In Progress': return 'rgba(255, 193, 7, 0.2)';
      case 'Pending': return 'rgba(100, 100, 100, 0.2)';
      default: return 'rgba(100, 100, 100, 0.2)';
    }
  };

  const getStatusTextColor = (status) => {
    switch(status) {
      case 'Completed': return '#4caf50';
      case 'In Progress': return '#ff9800';
      case 'Pending': return '#999';
      default: return '#999';
    }
  };

  const getProgressPercentage = (spent, allocation) => {
    return allocation > 0 ? Math.round((spent / allocation) * 100) : 0;
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 100) return '#f44336';
    if (percentage >= 80) return '#ff9800';
    return '#4caf50';
  };

  const totalAllocation = budgets.reduce((sum, b) => sum + b.allocation, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const overallPercentage = getProgressPercentage(totalSpent, totalAllocation);

  return (
    <div className="page-wrapper">
      <header>
        <h2>Property Budget Management</h2>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/manager-dashboard')}>← Back to Dashboard</button>

        <div className="stats-grid" style={{ marginBottom: '32px' }}>
          <div className="stat-card" style={{ background: 'rgba(33, 150, 243, 0.15)', borderColor: 'rgba(33, 150, 243, 0.3)' }}>
            <div className="stat-content">
              <p className="stat-label">Total Allocation</p>
              <p className="stat-value" style={{ color: '#2196f3' }}>₹{totalAllocation.toLocaleString()}</p>
            </div>
          </div>

          <div className="stat-card" style={{ background: 'rgba(255, 152, 0, 0.15)', borderColor: 'rgba(255, 152, 0, 0.3)' }}>
            <div className="stat-content">
              <p className="stat-label">Amount Spent</p>
              <p className="stat-value" style={{ color: '#ff9800' }}>₹{totalSpent.toLocaleString()}</p>
            </div>
          </div>

          <div className="stat-card" style={{ background: 'rgba(76, 175, 80, 0.15)', borderColor: 'rgba(76, 175, 80, 0.3)' }}>
            <div className="stat-content">
              <p className="stat-label">Remaining</p>
              <p className="stat-value" style={{ color: '#4caf50' }}>₹{(totalAllocation - totalSpent).toLocaleString()}</p>
            </div>
          </div>

          <div className="stat-card" style={{ background: 'rgba(156, 39, 176, 0.15)', borderColor: 'rgba(156, 39, 176, 0.3)' }}>
            <div className="stat-content">
              <p className="stat-label">Budget Usage</p>
              <p className="stat-value" style={{ color: '#9c27b0' }}>{overallPercentage}%</p>
            </div>
          </div>
        </div>

        {!showForm ? (
          <button className="add-btn" onClick={() => setShowForm(true)}>+ Add Budget Category</button>
        ) : null}

        {showForm && (
          <div className="form">
            <h3>Add New Budget Category</h3>
            <div className="form-group">
              <label>Category Name</label>
              <input 
                type="text" 
                placeholder="e.g., Maintenance & Repairs"
                value={newBudget.category}
                onChange={(e) => setNewBudget({...newBudget, category: e.target.value})}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Allocated Amount</label>
                <input 
                  type="number" 
                  placeholder="0"
                  value={newBudget.allocation}
                  onChange={(e) => setNewBudget({...newBudget, allocation: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Amount Spent</label>
                <input 
                  type="number" 
                  placeholder="0"
                  value={newBudget.spent}
                  onChange={(e) => setNewBudget({...newBudget, spent: e.target.value})}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select 
                value={newBudget.status}
                onChange={(e) => setNewBudget({...newBudget, status: e.target.value})}
              >
                <option>In Progress</option>
                <option>Completed</option>
                <option>Pending</option>
              </select>
            </div>
            <button className="submit-btn" onClick={handleAddBudget}>Add Budget</button>
            <button className="back-btn" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        )}

        <div className="data-container">
          <h3>Budget Categories ({budgets.length})</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ minWidth: '160px' }}>Category</th>
                <th style={{ minWidth: '110px' }}>Allocation</th>
                <th style={{ minWidth: '100px' }}>Spent</th>
                <th style={{ minWidth: '110px' }}>Remaining</th>
                <th style={{ minWidth: '140px' }}>Progress</th>
                <th style={{ minWidth: '100px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {budgets.map(budget => {
                const percentage = getProgressPercentage(budget.spent, budget.allocation);
                return (
                  <tr key={budget.id}>
                    <td>{budget.category}</td>
                    <td>₹{budget.allocation.toLocaleString()}</td>
                    <td style={{ fontWeight: '600' }}>₹{budget.spent.toLocaleString()}</td>
                    <td style={{ color: '#4caf50' }}>₹{(budget.allocation - budget.spent).toLocaleString()}</td>
                    <td>
                      <div style={{ width: '100%', background: 'rgba(100, 100, 100, 0.2)', borderRadius: '4px', height: '20px', overflow: 'hidden' }}>
                        <div style={{
                          width: `${Math.min(percentage, 100)}%`,
                          background: getProgressColor(percentage),
                          height: '100%',
                          textAlign: 'center',
                          color: 'white',
                          fontSize: '10px',
                          lineHeight: '20px'
                        }}>
                          {percentage}%
                        </div>
                      </div>
                    </td>
                    <td>
                      <span style={{
                        background: getStatusColor(budget.status),
                        color: getStatusTextColor(budget.status),
                        padding: '4px 10px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        {budget.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default PropertyBudget;
