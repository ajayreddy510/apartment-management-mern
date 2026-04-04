import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './ManagementPage.css';

function StaffScheduling() {
  const navigate = useNavigate();
  const [schedules, setSchedules] = useState([
    { id: 1, staffName: 'John Doe', date: '2026-04-05', shift: 'Morning (6AM-2PM)', task: 'Routine Maintenance' },
    { id: 2, staffName: 'Jane Smith', date: '2026-04-05', shift: 'Evening (2PM-10PM)', task: 'Security Patrol' }
  ]);
  const [showForm, setShowForm] = useState(false);
  const [newSchedule, setNewSchedule] = useState({ staffName: '', date: '', shift: '', task: '' });

  const handleAddSchedule = () => {
    if (newSchedule.staffName && newSchedule.date && newSchedule.shift && newSchedule.task) {
      setSchedules([...schedules, { id: schedules.length + 1, ...newSchedule }]);
      setNewSchedule({ staffName: '', date: '', shift: '', task: '' });
      setShowForm(false);
    }
  };

  return (
    <div className="page-wrapper">
      <header>
        <h2>Staff Scheduling</h2>
      </header>

      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/manager-dashboard')}>← Back to Dashboard</button>

        {!showForm ? (
          <button className="add-btn" onClick={() => setShowForm(true)}>+ Add Schedule</button>
        ) : null}

        {showForm && (
          <div className="form">
            <h3>Schedule Staff</h3>
            <div className="form-group">
              <label>Staff Member</label>
              <select value={newSchedule.staffName} onChange={(e) => setNewSchedule({...newSchedule, staffName: e.target.value})}>
                <option value="">Select Staff</option>
                <option value="John Doe">John Doe</option>
                <option value="Jane Smith">Jane Smith</option>
                <option value="Mike Johnson">Mike Johnson</option>
              </select>
            </div>
            <div className="form-group">
              <label>Date</label>
              <input 
                type="date" 
                value={newSchedule.date}
                onChange={(e) => setNewSchedule({...newSchedule, date: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Shift</label>
              <select value={newSchedule.shift} onChange={(e) => setNewSchedule({...newSchedule, shift: e.target.value})}>
                <option value="">Select Shift</option>
                <option value="Morning (6AM-2PM)">Morning (6AM-2PM)</option>
                <option value="Evening (2PM-10PM)">Evening (2PM-10PM)</option>
                <option value="Night (10PM-6AM)">Night (10PM-6AM)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Task/Duty</label>
              <input 
                type="text" 
                placeholder="e.g., Routine Maintenance"
                value={newSchedule.task}
                onChange={(e) => setNewSchedule({...newSchedule, task: e.target.value})}
              />
            </div>
            <button className="submit-btn" onClick={handleAddSchedule}>Add Schedule</button>
            <button className="back-btn" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        )}

        <div className="data-container">
          <h3>Staff Schedule</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ minWidth: '140px' }}>Staff Member</th>
                <th style={{ minWidth: '120px' }}>Date</th>
                <th style={{ minWidth: '140px' }}>Shift</th>
                <th style={{ minWidth: '180px' }}>Task</th>
              </tr>
            </thead>
            <tbody>
              {schedules.map(schedule => (
                <tr key={schedule.id}>
                  <td>{schedule.staffName}</td>
                  <td>{schedule.date}</td>
                  <td>{schedule.shift}</td>
                  <td>{schedule.task}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default StaffScheduling;
