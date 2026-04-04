import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RoleLogin from './components/RoleLogin';
import ResidentRegistration from './components/ResidentRegistration';
import ConnectionStatus from './components/ConnectionStatus';
import AdminDashboard from './components/AdminDashboard';
import ManagerDashboard from './components/ManagerDashboard';
import ResidentDashboard from './components/ResidentDashboard';
import ManageApartments from './components/ManageApartments';
import ManageResidents from './components/ManageResidents';
import MaintenanceRequestsPage from './components/MaintenanceRequestsPage';
import PaymentsPage from './components/PaymentsPage';
import SendNotices from './components/SendNotices';
import ManagerReports from './components/ManagerReports';
import ResidentMyRequests from './components/ResidentMyRequests';
import ResidentCreateRequest from './components/ResidentCreateRequest';
import ResidentMyPayments from './components/ResidentMyPayments';
import ResidentNotices from './components/ResidentNotices';
import ResidentStatistics from './components/ResidentStatistics';
import ResidentProfile from './components/ResidentProfile';
import PlaceholderPage from './components/PlaceholderPage';
import StaffManagement from './components/StaffManagement';
import FinancialOverview from './components/FinancialOverview';
import StaffScheduling from './components/StaffScheduling';
import VisitorManagement from './components/VisitorManagement';
import InventoryManagement from './components/InventoryManagement';
import ComplaintManagement from './components/ComplaintManagement';
import UserAccounts from './components/UserAccounts';
import SystemSettings from './components/SystemSettings';
import AuditLogs from './components/AuditLogs';
import Billing from './components/Billing';
import PropertyBudget from './components/PropertyBudget';
import EmergencyContacts from './components/EmergencyContacts';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* Login Route */}
        <Route path="/" element={<RoleLogin />} />
        <Route path="/login" element={<RoleLogin />} />
        
        {/* Registration Route */}
        <Route path="/register" element={<ResidentRegistration />} />
        
        {/* Connection Status Route */}
        <Route path="/status" element={<ConnectionStatus />} />
        
        {/* Role-Specific Dashboards */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/manager-dashboard" element={<ManagerDashboard />} />
        <Route path="/resident-dashboard" element={<ResidentDashboard />} />
        
        {/* Admin/Manager Pages */}
        <Route path="/manage-apartments" element={<ManageApartments />} />
        <Route path="/manage-residents" element={<ManageResidents />} />
        <Route path="/maintenance-requests" element={<MaintenanceRequestsPage />} />
        <Route path="/payments" element={<PaymentsPage />} />
        <Route path="/send-notices" element={<SendNotices />} />
        <Route path="/admin-reports" element={<ManagerReports />} />
        <Route path="/manager-reports" element={<ManagerReports />} />
        
        {/* Admin-Specific Features */}
        <Route path="/user-accounts" element={<UserAccounts />} />
        <Route path="/system-settings" element={<SystemSettings />} />
        <Route path="/audit-logs" element={<AuditLogs />} />
        <Route path="/financial-overview" element={<FinancialOverview />} />
        <Route path="/billing" element={<Billing />} />
        <Route path="/staff-management" element={<StaffManagement />} />
        
        {/* Manager-Specific Features */}
        <Route path="/staff-scheduling" element={<StaffScheduling />} />
        <Route path="/visitor-logs" element={<VisitorManagement />} />
        <Route path="/inventory" element={<InventoryManagement />} />
        <Route path="/complaints" element={<ComplaintManagement />} />
        <Route path="/property-budget" element={<PropertyBudget />} />
        <Route path="/emergency-contacts" element={<EmergencyContacts />} />
        
        {/* Resident Pages */}
        <Route path="/my-requests" element={<ResidentMyRequests />} />
        <Route path="/create-request" element={<ResidentCreateRequest />} />
        <Route path="/my-payments" element={<ResidentMyPayments />} />
        <Route path="/notices" element={<ResidentNotices />} />
        <Route path="/statistics" element={<ResidentStatistics />} />
        <Route path="/profile" element={<ResidentProfile />} />
        
        {/* Catch All */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
