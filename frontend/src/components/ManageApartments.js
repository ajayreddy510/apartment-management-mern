import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apartmentAPI } from '../services/api';
import './ManagementPage.css';

function ManageApartments() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [apartments, setApartments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    apartmentNumber: '',
    floor: '',
    bedrooms: '',
    bathrooms: '',
    squareFeet: '',
    monthlyRent: '',
    status: 'Available'
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/');
    } else {
      try {
        setUser(JSON.parse(userData));
        loadApartments();
      } catch (error) {
        console.error('Invalid stored user data. Clearing storage.', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        navigate('/');
      }
    }
  }, [navigate]);

  const loadApartments = async () => {
    try {
      const response = await apartmentAPI.getAllApartments();
      setApartments(response.data || []);
    } catch (error) {
      console.error('Error loading apartments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddApartment = async (e) => {
    e.preventDefault();
    try {
      await apartmentAPI.createApartment(formData);
      setFormData({
        apartmentNumber: '',
        floor: '',
        bedrooms: '',
        bathrooms: '',
        squareFeet: '',
        monthlyRent: '',
        status: 'Available'
      });
      setShowForm(false);
      loadApartments();
    } catch (error) {
      console.error('Error adding apartment:', error);
    }
  };

  const handleBackToDashboard = () => {
    const role = user?.role?.toLowerCase();
    if (role === 'admin') {
      navigate('/admin-dashboard');
    } else if (role === 'manager') {
      navigate('/manager-dashboard');
    } else {
      navigate('/resident-dashboard');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="page-wrapper">
      <header>
        <h2>Manage Apartments</h2>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={handleBackToDashboard}>← Back to Dashboard</button>

        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Add Apartment'}
        </button>

        {showForm && (
          <div className="modal">
            <form onSubmit={handleAddApartment} className="form">
              <h3>Add New Apartment</h3>
              <div className="form-group">
                <label>Apartment Number:</label>
                <input 
                  type="text" 
                  required 
                  value={formData.apartmentNumber}
                  onChange={(e) => setFormData({...formData, apartmentNumber: e.target.value})}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Floor:</label>
                  <input 
                    type="number" 
                    required 
                    value={formData.floor}
                    onChange={(e) => setFormData({...formData, floor: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Bedrooms:</label>
                  <input 
                    type="number" 
                    required 
                    value={formData.bedrooms}
                    onChange={(e) => setFormData({...formData, bedrooms: e.target.value})}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Bathrooms:</label>
                  <input 
                    type="number" 
                    required 
                    value={formData.bathrooms}
                    onChange={(e) => setFormData({...formData, bathrooms: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Square Feet:</label>
                  <input 
                    type="number" 
                    value={formData.squareFeet}
                    onChange={(e) => setFormData({...formData, squareFeet: e.target.value})}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Monthly Rent:</label>
                <input 
                  type="number" 
                  required 
                  value={formData.monthlyRent}
                  onChange={(e) => setFormData({...formData, monthlyRent: e.target.value})}
                />
              </div>
              <button type="submit" className="submit-btn">Create Apartment</button>
            </form>
          </div>
        )}

        <div className="data-container">
          <h3>Apartments ({apartments.length})</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Apartment</th>
                <th>Floor</th>
                <th>Bedrooms</th>
                <th>Bathrooms</th>
                <th>Rent</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {apartments.map(apt => (
                <tr key={apt._id}>
                  <td>{apt.apartmentNumber}</td>
                  <td>{apt.floor}</td>
                  <td>{apt.bedrooms}</td>
                  <td>{apt.bathrooms}</td>
                  <td>${apt.monthlyRent}</td>
                  <td><span className={`status ${apt.status.toLowerCase()}`}>{apt.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ManageApartments;
