import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { NotificationProvider } from './contexts/NotificationContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import NewTicket from './pages/NewTicket';
import AllTickets from './pages/AllTickets';
import AdminDashboard from './pages/AdminDashboard';
import MyTickets from './pages/MyTickets';
import TicketDetails from './pages/TicketDetails';
import ProfileSettings from './pages/ProfileSettings';

// Placeholder components for missing admin features
const AdminReports = () => (
  <div className="min-h-screen bg-gray-50 py-12 px-4">
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Reports & Analytics</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600 mb-6">Comprehensive reporting and analytics dashboard will be implemented here.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Ticket Statistics</h3>
            <p className="text-sm text-gray-600">Monthly and yearly ticket trends</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Department Performance</h3>
            <p className="text-sm text-gray-600">Response times and resolution rates</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Custom Reports</h3>
            <p className="text-sm text-gray-600">Export and filter capabilities</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const AdminUsers = () => (
  <div className="min-h-screen bg-gray-50 py-12 px-4">
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">User Management</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600 mb-6">User administration and role management will be implemented here.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">User Roles & Permissions</h3>
            <p className="text-sm text-gray-600">Manage student, faculty, and admin access levels</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Department Assignment</h3>
            <p className="text-sm text-gray-600">Assign faculty to specific departments</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

function App() {
  const token = localStorage.getItem('token');

  return (
    <NotificationProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Navigate to={token ? "/dashboard" : "/login"} />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/my-tickets" element={<ProtectedRoute><MyTickets /></ProtectedRoute>} />
              <Route path="/new-ticket" element={<ProtectedRoute><NewTicket /></ProtectedRoute>} />
              <Route path="/submit-ticket" element={<Navigate to="/new-ticket" />} />
              <Route path="/tickets/:id" element={<ProtectedRoute><TicketDetails /></ProtectedRoute>} />
              <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/tickets" element={<ProtectedRoute allowedRoles={['admin']}><AllTickets /></ProtectedRoute>} />
              <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={['admin']}><AdminReports /></ProtectedRoute>} />
              <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><AdminUsers /></ProtectedRoute>} />
              <Route path="/settings" element={<ProtectedRoute><ProfileSettings /></ProtectedRoute>} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </NotificationProvider>
  );
}

export default App;
