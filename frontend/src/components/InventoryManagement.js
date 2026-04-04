import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './ManagementPage.css';

function InventoryManagement() {
  const navigate = useNavigate();
  const [inventory, setInventory] = useState([
    { id: 1, itemName: 'Paint Cans', quantity: 15, unit: 'Cans', location: 'Storage Room' },
    { id: 2, itemName: 'Light Bulbs', quantity: 45, unit: 'Units', location: 'Maintenance Office' },
    { id: 3, itemName: 'Cleaning Supplies', quantity: 30, unit: 'Boxes', location: 'Cleaning Closet' }
  ]);
  const [showForm, setShowForm] = useState(false);
  const [newItem, setNewItem] = useState({ itemName: '', quantity: '', unit: '', location: '' });

  const handleAddItem = () => {
    if (newItem.itemName && newItem.quantity && newItem.unit && newItem.location) {
      setInventory([...inventory, { id: inventory.length + 1, ...newItem, quantity: parseInt(newItem.quantity) }]);
      setNewItem({ itemName: '', quantity: '', unit: '', location: '' });
      setShowForm(false);
    }
  };

  return (
    <div className="page-wrapper">
      <header>
        <h2>Inventory Management</h2>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/manager-dashboard')}>← Back to Dashboard</button>

        {!showForm ? (
          <button className="add-btn" onClick={() => setShowForm(true)}>+ Add Item</button>
        ) : null}

        {showForm && (
          <div className="form">
            <h3>Add Inventory Item</h3>
            <div className="form-group">
              <label>Item Name</label>
              <input 
                type="text" 
                placeholder="e.g., Paint Cans"
                value={newItem.itemName}
                onChange={(e) => setNewItem({...newItem, itemName: e.target.value})}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Quantity</label>
                <input 
                  type="number" 
                  placeholder="0"
                  value={newItem.quantity}
                  onChange={(e) => setNewItem({...newItem, quantity: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Unit</label>
                <input 
                  type="text" 
                  placeholder="e.g., Cans, Boxes"
                  value={newItem.unit}
                  onChange={(e) => setNewItem({...newItem, unit: e.target.value})}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Storage Location</label>
              <input 
                type="text" 
                placeholder="e.g., Storage Room"
                value={newItem.location}
                onChange={(e) => setNewItem({...newItem, location: e.target.value})}
              />
            </div>
            <button className="submit-btn" onClick={handleAddItem}>Add Item</button>
            <button className="back-btn" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        )}

        <div className="data-container">
          <h3>Current Inventory</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ minWidth: '150px' }}>Item Name</th>
                <th style={{ minWidth: '100px' }}>Quantity</th>
                <th style={{ minWidth: '100px' }}>Unit</th>
                <th style={{ minWidth: '150px' }}>Location</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map(item => (
                <tr key={item.id}>
                  <td>{item.itemName}</td>
                  <td>{item.quantity}</td>
                  <td>{item.unit}</td>
                  <td>{item.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default InventoryManagement;
