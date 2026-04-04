import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ConnectionStatus.css';

const BACKEND_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

function ConnectionStatus() {
  const [status, setStatus] = useState({
    frontend: { status: 'checking', timestamp: null },
    backend: { status: 'checking', details: null },
    mongodb: { status: 'checking', details: null }
  });

  useEffect(() => {
    checkConnections();
    // Check connections every 5 seconds
    const interval = setInterval(checkConnections, 5000);
    return () => clearInterval(interval);
  }, []);

  const checkConnections = async () => {
    const newStatus = {
      frontend: { status: 'connected', timestamp: new Date().toISOString() },
      backend: { status: 'checking', details: null },
      mongodb: { status: 'checking', details: null }
    };

    // Check Backend
    try {
      const backendResponse = await axios.get(`${BACKEND_BASE_URL}/api/status`, {
        timeout: 5000
      });
      newStatus.backend = {
        status: 'connected',
        details: backendResponse.data
      };

      // MongoDB status is in backend response
      if (backendResponse.data.database.status === 'connected') {
        newStatus.mongodb = {
          status: 'connected',
          details: backendResponse.data.database
        };
      } else {
        newStatus.mongodb = {
          status: 'disconnected',
          details: backendResponse.data.database
        };
      }
    } catch (error) {
      newStatus.backend = {
        status: 'disconnected',
        details: { error: error.message }
      };
      newStatus.mongodb = {
        status: 'disconnected',
        details: { error: 'Cannot verify MongoDB connection' }
      };
    }

    setStatus(newStatus);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected':
        return '#4caf50';
      case 'disconnected':
        return '#f44336';
      case 'checking':
        return '#ff9800';
      default:
        return '#999';
    }
  };

  return (
    <div className="connection-status-container">
      <div className="status-header">
        <h1>🔌 System Connection Status</h1>
        <p>Last checked: {status.frontend.timestamp ? new Date(status.frontend.timestamp).toLocaleTimeString() : 'never'}</p>
      </div>

      <div className="status-grid">
        {/* Frontend Status */}
        <div className="status-card">
          <div className="status-icon" style={{ color: getStatusColor(status.frontend.status) }}>
            ⚛️
          </div>
          <h2>Frontend</h2>
          <p className="status-badge" style={{ borderColor: getStatusColor(status.frontend.status), color: getStatusColor(status.frontend.status) }}>
            {status.frontend.status.toUpperCase()}
          </p>
          <div className="details">
            <p><strong>URL:</strong> http://localhost:3004</p>
            <p><strong>Framework:</strong> React 18</p>
            <p><strong>Status:</strong> Running</p>
          </div>
        </div>

        {/* Backend Status */}
        <div className="status-card">
          <div className="status-icon" style={{ color: getStatusColor(status.backend.status) }}>
            🖥️
          </div>
          <h2>Backend API</h2>
          <p className="status-badge" style={{ borderColor: getStatusColor(status.backend.status), color: getStatusColor(status.backend.status) }}>
            {status.backend.status.toUpperCase()}
          </p>
          <div className="details">
            {status.backend.details?.details?.server ? (
              <>
                <p><strong>URL:</strong> {BACKEND_BASE_URL}</p>
                <p><strong>Framework:</strong> Express.js</p>
                <p><strong>Port:</strong> {status.backend.details.details.server.port || 'N/A'}</p>
              </>
            ) : status.backend.details?.error ? (
              <p style={{ color: '#f44336' }}>⚠️ {status.backend.details.error}</p>
            ) : (
              <p>Checking...</p>
            )}
          </div>
        </div>

        {/* MongoDB Status */}
        <div className="status-card">
          <div className="status-icon" style={{ color: getStatusColor(status.mongodb.status) }}>
            🗄️
          </div>
          <h2>MongoDB Database</h2>
          <p className="status-badge" style={{ borderColor: getStatusColor(status.mongodb.status), color: getStatusColor(status.mongodb.status) }}>
            {status.mongodb.status.toUpperCase()}
          </p>
          <div className="details">
            {status.mongodb.details?.details?.name ? (
              <>
                <p><strong>Database:</strong> {status.mongodb.details.details.name}</p>
                <p><strong>Host:</strong> MongoDB Atlas</p>
                <p><strong>Status:</strong> Connected</p>
              </>
            ) : status.mongodb.details?.error ? (
              <p style={{ color: '#f44336' }}>⚠️ {status.mongodb.details.error}</p>
            ) : (
              <p>Checking...</p>
            )}
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="status-summary">
        <h3>📊 System Summary</h3>
        <div className="summary-content">
          <p>
            <span className="dot" style={{ backgroundColor: getStatusColor(status.frontend.status) }}></span>
            Frontend: <strong>{status.frontend.status.toUpperCase()}</strong>
          </p>
          <p>
            <span className="dot" style={{ backgroundColor: getStatusColor(status.backend.status) }}></span>
            Backend: <strong>{status.backend.status.toUpperCase()}</strong>
          </p>
          <p>
            <span className="dot" style={{ backgroundColor: getStatusColor(status.mongodb.status) }}></span>
            Database: <strong>{status.mongodb.status.toUpperCase()}</strong>
          </p>
        </div>

        {status.frontend.status === 'connected' && status.backend.status === 'connected' && status.mongodb.status === 'connected' ? (
          <div className="all-connected">
            ✅ <strong>All systems connected!</strong> Application is ready to use.
          </div>
        ) : (
          <div className="not-connected">
            ⚠️ <strong>Connection issues detected.</strong> Please check the details above.
          </div>
        )}
      </div>

      {/* Manual Refresh Button */}
      <button className="refresh-btn" onClick={checkConnections}>
        🔄 Check Now
      </button>
    </div>
  );
}

export default ConnectionStatus;
