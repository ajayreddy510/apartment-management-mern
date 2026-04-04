import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './ManagementPage.css';

function Billing() {
  const navigate = useNavigate();
  const [invoices, setInvoices] = useState([
    { id: 1, invoiceNo: 'INV-2026-001', apartment: 'A-101', resident: 'Rajesh Kumar', amount: 15000, dueDate: '2026-04-15', status: 'Paid', issueDate: '2026-04-01' },
    { id: 2, invoiceNo: 'INV-2026-002', apartment: 'B-205', resident: 'Priya Singh', amount: 15000, dueDate: '2026-04-15', status: 'Pending', issueDate: '2026-04-01' },
    { id: 3, invoiceNo: 'INV-2026-003', apartment: 'C-310', resident: 'Vikram Patel', amount: 15000, dueDate: '2026-04-15', status: 'Overdue', issueDate: '2026-03-15' }
  ]);
  const [showForm, setShowForm] = useState(false);
  const [newInvoice, setNewInvoice] = useState({ invoiceNo: '', apartment: '', resident: '', amount: '', dueDate: '', status: 'Pending', issueDate: '' });

  const handleAddInvoice = () => {
    if (newInvoice.invoiceNo && newInvoice.apartment && newInvoice.resident && newInvoice.amount && newInvoice.dueDate) {
      setInvoices([...invoices, { id: invoices.length + 1, ...newInvoice, amount: parseInt(newInvoice.amount) }]);
      setNewInvoice({ invoiceNo: '', apartment: '', resident: '', amount: '', dueDate: '', status: 'Pending', issueDate: '' });
      setShowForm(false);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Paid': return 'rgba(76, 175, 80, 0.2)';
      case 'Pending': return 'rgba(255, 193, 7, 0.2)';
      case 'Overdue': return 'rgba(244, 67, 54, 0.2)';
      default: return 'rgba(100, 100, 100, 0.2)';
    }
  };

  const getStatusTextColor = (status) => {
    switch(status) {
      case 'Paid': return '#4caf50';
      case 'Pending': return '#ff9800';
      case 'Overdue': return '#f44336';
      default: return '#999';
    }
  };

  const handleLogout = async () => {
    try {
      await authAPI.logout();
    } catch (err) {
      console.error('Logout error:', err);
    }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const totalBilled = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  const totalPaid = invoices.filter(inv => inv.status === 'Paid').reduce((sum, inv) => sum + inv.amount, 0);
  const totalPending = invoices.filter(inv => inv.status !== 'Paid').reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <div className="page-wrapper">
      <header>
        <h2>Billing & Invoicing</h2>
        <button id="logoutBtn" onClick={handleLogout}>Logout</button>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/admin-dashboard')}>← Back to Dashboard</button>

        <div className="stats-grid" style={{ marginBottom: '32px' }}>
          <div className="stat-card" style={{ background: 'rgba(76, 175, 80, 0.15)', borderColor: 'rgba(76, 175, 80, 0.3)' }}>
            <div className="stat-content">
              <p className="stat-label">Total Billed</p>
              <p className="stat-value" style={{ color: '#4caf50' }}>₹{totalBilled.toLocaleString()}</p>
            </div>
          </div>

          <div className="stat-card" style={{ background: 'rgba(33, 150, 243, 0.15)', borderColor: 'rgba(33, 150, 243, 0.3)' }}>
            <div className="stat-content">
              <p className="stat-label">Total Paid</p>
              <p className="stat-value" style={{ color: '#2196f3' }}>₹{totalPaid.toLocaleString()}</p>
            </div>
          </div>

          <div className="stat-card" style={{ background: 'rgba(255, 152, 0, 0.15)', borderColor: 'rgba(255, 152, 0, 0.3)' }}>
            <div className="stat-content">
              <p className="stat-label">Outstanding</p>
              <p className="stat-value" style={{ color: '#ff9800' }}>₹{totalPending.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {!showForm ? (
          <button className="add-btn" onClick={() => setShowForm(true)}>+ Create Invoice</button>
        ) : null}

        {showForm && (
          <div className="form">
            <h3>Create New Invoice</h3>
            <div className="form-group">
              <label>Invoice Number</label>
              <input 
                type="text" 
                placeholder="e.g., INV-2026-004"
                value={newInvoice.invoiceNo}
                onChange={(e) => setNewInvoice({...newInvoice, invoiceNo: e.target.value})}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Apartment</label>
                <input 
                  type="text" 
                  placeholder="e.g., A-101"
                  value={newInvoice.apartment}
                  onChange={(e) => setNewInvoice({...newInvoice, apartment: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Resident Name</label>
                <input 
                  type="text" 
                  placeholder="Resident name"
                  value={newInvoice.resident}
                  onChange={(e) => setNewInvoice({...newInvoice, resident: e.target.value})}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Amount</label>
                <input 
                  type="number" 
                  placeholder="0"
                  value={newInvoice.amount}
                  onChange={(e) => setNewInvoice({...newInvoice, amount: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Due Date</label>
                <input 
                  type="date" 
                  value={newInvoice.dueDate}
                  onChange={(e) => setNewInvoice({...newInvoice, dueDate: e.target.value})}
                />
              </div>
            </div>
            <button className="submit-btn" onClick={handleAddInvoice}>Create Invoice</button>
            <button className="back-btn" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        )}

        <div className="data-container">
          <h3>Invoices ({invoices.length})</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ minWidth: '120px' }}>Invoice No</th>
                <th style={{ minWidth: '110px' }}>Apartment</th>
                <th style={{ minWidth: '140px' }}>Resident</th>
                <th style={{ minWidth: '100px' }}>Amount</th>
                <th style={{ minWidth: '120px' }}>Due Date</th>
                <th style={{ minWidth: '100px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map(invoice => (
                <tr key={invoice.id}>
                  <td>{invoice.invoiceNo}</td>
                  <td>{invoice.apartment}</td>
                  <td>{invoice.resident}</td>
                  <td style={{ fontWeight: '600' }}>₹{invoice.amount.toLocaleString()}</td>
                  <td>{invoice.dueDate}</td>
                  <td>
                    <span style={{
                      background: getStatusColor(invoice.status),
                      color: getStatusTextColor(invoice.status),
                      padding: '4px 10px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      {invoice.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Billing;
