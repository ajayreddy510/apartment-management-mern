import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './ManagementPage.css';

function FinancialOverview() {
  const navigate = useNavigate();
  const [financialData] = useState({
    totalRevenue: 125000,
    pendingPayments: 8500,
    collectedThisMonth: 42000,
    maintenanceExpenses: 5200,
    adminExpenses: 3400,
    profitMargin: 78.5
  });

  const [transactions] = useState([
    { id: 1, type: 'Income', description: 'Rent - A Block', amount: 42000, date: '2026-04-01' },
    { id: 2, type: 'Expense', description: 'Maintenance Work', amount: -2100, date: '2026-04-02' },
    { id: 3, type: 'Income', description: 'Late Payment Fee', amount: 500, date: '2026-04-03' },
    { id: 4, type: 'Expense', description: 'Utilities', amount: -3400, date: '2026-04-04' }
  ]);

  return (
    <div className="page-wrapper">
      <header>
        <h2>Financial Overview</h2>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/admin-dashboard')}>← Back to Dashboard</button>

        <div className="stats-grid" style={{ marginBottom: '32px' }}>
          <div className="stat-card" style={{ background: 'rgba(76, 175, 80, 0.15)', borderColor: 'rgba(76, 175, 80, 0.3)' }}>
            <div className="stat-content">
              <p className="stat-label">Total Revenue</p>
              <p className="stat-value" style={{ color: '#4caf50' }}>₹{financialData.totalRevenue.toLocaleString()}</p>
            </div>
          </div>

          <div className="stat-card" style={{ background: 'rgba(255, 152, 0, 0.15)', borderColor: 'rgba(255, 152, 0, 0.3)' }}>
            <div className="stat-content">
              <p className="stat-label">Pending Payments</p>
              <p className="stat-value" style={{ color: '#ff9800' }}>₹{financialData.pendingPayments.toLocaleString()}</p>
            </div>
          </div>

          <div className="stat-card" style={{ background: 'rgba(33, 150, 243, 0.15)', borderColor: 'rgba(33, 150, 243, 0.3)' }}>
            <div className="stat-content">
              <p className="stat-label">This Month</p>
              <p className="stat-value" style={{ color: '#2196f3' }}>₹{financialData.collectedThisMonth.toLocaleString()}</p>
            </div>
          </div>

          <div className="stat-card" style={{ background: 'rgba(244, 67, 54, 0.15)', borderColor: 'rgba(244, 67, 54, 0.3)' }}>
            <div className="stat-content">
              <p className="stat-label">Profit Margin</p>
              <p className="stat-value" style={{ color: '#f44336' }}>{financialData.profitMargin}%</p>
            </div>
          </div>
        </div>

        <div className="data-container">
          <h3>Recent Transactions</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ minWidth: '100px' }}>Type</th>
                <th style={{ minWidth: '150px' }}>Description</th>
                <th style={{ minWidth: '120px' }}>Amount</th>
                <th style={{ minWidth: '120px' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(transaction => (
                <tr key={transaction.id}>
                  <td>
                    <span style={{
                      background: transaction.type === 'Income' ? 'rgba(76, 175, 80, 0.2)' : 'rgba(244, 67, 54, 0.2)',
                      color: transaction.type === 'Income' ? '#4caf50' : '#f44336',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      {transaction.type}
                    </span>
                  </td>
                  <td>{transaction.description}</td>
                  <td style={{ color: transaction.amount > 0 ? '#4caf50' : '#f44336', fontWeight: '600' }}>
                    {transaction.amount > 0 ? '+' : ''}₹{Math.abs(transaction.amount).toLocaleString()}
                  </td>
                  <td>{transaction.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default FinancialOverview;
