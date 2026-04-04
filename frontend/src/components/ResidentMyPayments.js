import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { paymentAPI } from '../services/api';
import './ResidentPages.css';

function ResidentMyPayments() {
  const navigate = useNavigate();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [totalAmount, setTotalAmount] = useState(0);
  const [paidAmount, setPaidAmount] = useState(0);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        loadPayments(parsedUser.id);
      } catch (error) {
        console.error('Invalid stored user data. Clearing storage.', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        navigate('/login');
      }
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const loadPayments = async (userId) => {
    try {
      setLoading(true);
      setError('');
      const response = await paymentAPI.getPaymentsByResident(userId);
      const paymentsList = response.data || [];
      setPayments(paymentsList);

      const total = paymentsList.reduce((sum, p) => sum + (p.amount || 0), 0);
      const paid = paymentsList.reduce((sum, p) => sum + (p.status === 'Paid' ? (p.amount || 0) : 0), 0);
      setTotalAmount(total);
      setPaidAmount(paid);
    } catch (err) {
      setError('Failed to load payments. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'paid': return '#4caf50';
      case 'pending': return '#ff9800';
      case 'overdue': return '#f44336';
      default: return '#2196f3';
    }
  };

  return (
    <div className="resident-page">
      <div className="page-header">
        <button className="back-button" onClick={() => navigate('/resident-dashboard')}>← Back</button>
        <h1>💰 My Payments</h1>
      </div>

      {error && <div className="error-banner"><span>{error}</span><button className="retry-btn" onClick={loadPayments}>Retry</button></div>}

      <div className="summary-cards">
        <div className="summary-card">
          <h3>Total Amount</h3>
          <p className="amount">₹{totalAmount.toFixed(2)}</p>
        </div>
        <div className="summary-card">
          <h3>Paid Amount</h3>
          <p className="amount paid">₹{paidAmount.toFixed(2)}</p>
        </div>
        <div className="summary-card">
          <h3>Outstanding</h3>
          <p className="amount pending">₹{(totalAmount - paidAmount).toFixed(2)}</p>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading payments...</div>
      ) : payments.length === 0 ? (
        <div className="empty-state">
          <p>No payment records found</p>
        </div>
      ) : (
        <div className="payments-table">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Due Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.map(payment => (
                <tr key={payment._id}>
                  <td>{new Date(payment.createdAt).toLocaleDateString()}</td>
                  <td>{payment.description || 'Rent Payment'}</td>
                  <td>₹{payment.amount}</td>
                  <td><span className="badge" style={{ borderColor: getStatusColor(payment.status), color: getStatusColor(payment.status) }}>{payment.status}</span></td>
                  <td>{payment.dueDate ? new Date(payment.dueDate).toLocaleDateString() : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ResidentMyPayments;
