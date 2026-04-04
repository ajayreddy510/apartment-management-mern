import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { paymentAPI } from '../services/api';
import './ManagementPage.css';

function PaymentsPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const dashboardRoute = user?.role?.toLowerCase() === 'admin' ? '/admin-dashboard' : '/manager-dashboard';
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    try {
      setLoading(true);
      const response = await paymentAPI.getAllPayments();
      setPayments(response.data || []);
    } catch (err) {
      setError('Unable to load payment records.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <header>
        <h2>Payment Records</h2>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={() => navigate(dashboardRoute)}>← Back to Dashboard</button>

        <div className="data-container">
          <h3>All Payments</h3>
          {error && <p style={{ color: 'red' }}>{error}</p>}

          {loading ? (
            <div className="loading">Loading payments...</div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Resident</th>
                  <th>Apartment</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment._id}>
                    <td>{payment.residentId?.userId?.name || payment.residentId?.name || 'N/A'}</td>
                    <td>{payment.apartmentId?.apartmentNumber || 'N/A'}</td>
                    <td>₹{payment.amount || 0}</td>
                    <td>{payment.status}</td>
                    <td>{payment.createdAt ? new Date(payment.createdAt).toLocaleDateString() : '-'}</td>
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

export default PaymentsPage;
