import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apartmentAPI, maintenanceAPI, paymentAPI, noticeAPI } from '../services/api';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [apartments, setApartments] = useState([]);
  const [maintenanceRequests, setMaintenanceRequests] = useState([]);
  const [payments, setPayments] = useState([]);
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/');
    } else {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        loadData();
      } catch (error) {
        console.error('Invalid stored user data. Clearing storage.', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        navigate('/');
      }
    }
  }, [navigate]);

  const loadData = async () => {
    try {
      const [apartmentsRes, maintenanceRes, paymentsRes, noticesRes] = await Promise.all([
        apartmentAPI.getAllApartments(),
        maintenanceAPI.getAllRequests(),
        paymentAPI.getAllPayments(),
        noticeAPI.getAllNotices()
      ]);

      setApartments(apartmentsRes.data || []);
      setMaintenanceRequests(maintenanceRes.data || []);
      setPayments(paymentsRes.data || []);
      setNotices(noticesRes.data || []);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  if (!user) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard-wrapper">
      <header>
        <h2 id="welcomeText">Welcome, {user.name}!</h2>
        <button id="logoutBtn" onClick={handleLogout}>Logout</button>
      </header>

      <div className="center-wrapper">
        <div className="dashboard">
          <div className="role" id="roleText">{user.role} Dashboard</div>

          <div className="cards">
            {(user.role === 'Admin' || user.role === 'Manager') && (
              <>
                <div className="card" onClick={() => handleNavigation('/manage-apartments')}>
                  <div className="icon">🏢</div>
                  <div>
                    <h3>Manage Apartments</h3>
                    <p>Add / Edit apartment details</p>
                  </div>
                </div>

                <div className="card" onClick={() => handleNavigation('/manage-residents')}>
                  <div className="icon">👨‍👩‍👧</div>
                  <div>
                    <h3>Manage Residents</h3>
                    <p>Add or remove residents</p>
                  </div>
                </div>

                <div className="card" onClick={() => handleNavigation('/maintenance-requests')}>
                  <div className="icon">🛠</div>
                  <div>
                    <h3>Maintenance Requests</h3>
                    <p>View & resolve complaints</p>
                  </div>
                </div>

                <div className="card" onClick={() => handleNavigation('/payments')}>
                  <div className="icon">💰</div>
                  <div>
                    <h3>Payments</h3>
                    <p>Track maintenance payments</p>
                  </div>
                </div>

                <div className="card" onClick={() => handleNavigation('/admin-notices')}>
                  <div className="icon">📢</div>
                  <div>
                    <h3>Notices</h3>
                    <p>Create & manage announcements</p>
                  </div>
                </div>

                <div className="card" onClick={() => handleNavigation('/admin-reports')}>
                  <div className="icon">📊</div>
                  <div>
                    <h3>Reports</h3>
                    <p>View statistics and analytics</p>
                  </div>
                </div>
              </>
            )}

            {user.role === 'Resident' && (
              <>
                <div className="card" onClick={() => handleNavigation('/resident-my-requests')}>
                  <div className="icon">🛠</div>
                  <div>
                    <h3>My Requests</h3>
                    <p>View maintenance requests</p>
                  </div>
                </div>

                <div className="card" onClick={() => handleNavigation('/resident-maintenance')}>
                  <div className="icon">📋</div>
                  <div>
                    <h3>Create Request</h3>
                    <p>Submit new maintenance request</p>
                  </div>
                </div>

                <div className="card" onClick={() => handleNavigation('/resident-payments')}>
                  <div className="icon">💳</div>
                  <div>
                    <h3>My Payments</h3>
                    <p>View payment history</p>
                  </div>
                </div>

                <div className="card" onClick={() => handleNavigation('/resident-notices')}>
                  <div className="icon">📢</div>
                  <div>
                    <h3>Notices</h3>
                    <p>Read important announcements</p>
                  </div>
                </div>

                <div className="card" onClick={() => handleNavigation('/resident-statistics')}>
                  <div className="icon">📊</div>
                  <div>
                    <h3>My Statistics</h3>
                    <p>View personal analytics</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
