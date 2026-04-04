import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './RoleLogin.css';

function RoleLogin() {
  const navigate = useNavigate();
  const [activeRole, setActiveRole] = useState('resident'); // resident, admin, manager
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberEmail, setRememberEmail] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Load remembered email on mount
  React.useEffect(() => {
    const stored = localStorage.getItem('rememberEmail');
    if (stored) {
      setEmail(stored);
      setRememberEmail(true);
    }
  }, []);

  const handleRoleChange = (role) => {
    setActiveRole(role);
    setEmail('');
    setPassword('');
    setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authAPI.login({ email, password });
      
      // Check if user role matches selected role
      const userRole = response.data.user.role.toLowerCase();
      if (userRole !== activeRole) {
        setError(`This account is for ${userRole}s. Please select the correct role or login with the right account.`);
        setLoading(false);
        return;
      }

      // Save token and user
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));

      // Remember email if checked
      if (rememberEmail) {
        localStorage.setItem('rememberEmail', email);
      } else {
        localStorage.removeItem('rememberEmail');
      }

      // Navigate to role-specific dashboard
      if (userRole === 'admin') {
        navigate('/admin-dashboard');
      } else if (userRole === 'manager') {
        navigate('/manager-dashboard');
      } else {
        navigate('/resident-dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const getRoleInfo = () => {
    const roleInfos = {
      resident: {
        title: 'RESIDENT LOGIN',
        description: 'Sign in to manage your requests, payments, and notices',
        icon: '🏠'
      },
      admin: {
        title: 'ADMIN LOGIN',
        description: 'Sign in to manage the entire apartment complex',
        icon: '👨‍💼'
      },
      manager: {
        title: 'MANAGER LOGIN',
        description: 'Sign in to manage apartments and residents',
        icon: '📋'
      }
    };
    return roleInfos[activeRole];
  };

  const roleInfo = getRoleInfo();

  return (
    <div className="role-login-container">
      {/* Role Selection Tabs */}
      <div className="role-tabs">
        <button
          className={`role-tab ${activeRole === 'resident' ? 'active' : ''}`}
          onClick={() => handleRoleChange('resident')}
        >
          RESIDENT
        </button>
        <button
          className={`role-tab ${activeRole === 'manager' ? 'active' : ''}`}
          onClick={() => handleRoleChange('manager')}
        >
          MANAGER
        </button>
        <button
          className={`role-tab ${activeRole === 'admin' ? 'active' : ''}`}
          onClick={() => handleRoleChange('admin')}
        >
          ADMIN
        </button>
      </div>

      {/* Login Form Container */}
      <div className="role-login-wrapper">
        {/* Left Section - Info */}
        <div className="login-info-section">
          <div className="role-icon">{roleInfo.icon}</div>
          <h2>{roleInfo.title}</h2>
          <p className="role-description">{roleInfo.description}</p>
        </div>

        {/* Right Section - Form */}
        <div className="login-form-section">
          <form onSubmit={handleLogin} className="role-login-form">
            {/* Error Message */}
            {error && <div className="error-message">⚠️ {error}</div>}

            {/* Email Input */}
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password Input */}
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Remember Email Checkbox */}
            <div className="form-group checkbox">
              <input
                type="checkbox"
                id="rememberEmail"
                checked={rememberEmail}
                onChange={(e) => setRememberEmail(e.target.checked)}
              />
              <label htmlFor="rememberEmail">Remember my email</label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Info Box */}
          <div className="info-box">
            <div className="info-label">ℹ️ NEW TO OUR SYSTEM?</div>
            {activeRole === 'resident' ? (
              <>
                <p>New residents can create an account here</p>
                <button
                  type="button"
                  className="register-link-btn"
                  onClick={() => navigate('/register')}
                >
                  Create Account
                </button>
              </>
            ) : (
              <p>Contact your administrator to create an account.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoleLogin;
