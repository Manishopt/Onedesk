import { useState, useEffect } from 'react';
import api from '../services/api';

const StatsCard = ({ role, userId }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        setError(null);

        // Build query parameters based on role
        const params = new URLSearchParams();
        if (role === 'student') {
          // Students see their own stats
          params.append('limit', '1000'); // Get all their complaints
        } else if (role === 'admin') {
          // Admins see all stats
          params.append('limit', '1000'); // Get all complaints
        }

        const response = await api.get(`/complaints?${params.toString()}`);
        const complaints = response.data.data || [];

        // Calculate stats based on role
        if (role === 'student') {
          const activeTickets = complaints.filter(c => c.status === 'Pending' || c.status === 'In-Progress').length;
          const resolvedTickets = complaints.filter(c => c.status === 'Resolved').length;
          const accountAge = Math.floor((Date.now() - new Date(complaints[0]?.createdAt || Date.now())) / (1000 * 60 * 60 * 24)) || 0;

          setStats({
            activeTickets,
            resolvedTickets,
            accountAge: accountAge || 1,
          });
        } else if (role === 'admin') {
          const totalTickets = complaints.length;
          const pendingTickets = complaints.filter(c => c.status === 'Pending').length;
          const resolvedTickets = complaints.filter(c => c.status === 'Resolved').length;
          const inProgressTickets = complaints.filter(c => c.status === 'In-Progress').length;

          // Calculate average resolution time (simplified)
          const resolvedComplaints = complaints.filter(c => c.status === 'Resolved' && c.updatedAt);
          const avgResolutionTime = resolvedComplaints.length > 0
            ? Math.floor(
                resolvedComplaints.reduce((acc, c) => {
                  const created = new Date(c.createdAt);
                  const resolved = new Date(c.updatedAt);
                  return acc + (resolved - created);
                }, 0) / resolvedComplaints.length / (1000 * 60 * 60 * 24)
              )
            : 0;

          setStats({
            totalTickets,
            pendingTickets,
            resolvedTickets,
            inProgressTickets,
            avgResolutionTime,
          });
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
        setError(error.response?.data?.msg || 'Failed to load statistics');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [role, userId]);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="mr-2">📊</span>
          Account Statistics
        </h3>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          <span className="ml-3 text-gray-600">Loading statistics...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="mr-2">📊</span>
          Account Statistics
        </h3>
        <div className="text-center py-8">
          <div className="text-red-500 mb-2">
            <svg className="mx-auto h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  if (role === 'student') {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="mr-2">📊</span>
          Account Statistics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-3xl font-bold text-blue-600 mb-1">{stats.activeTickets}</div>
            <div className="text-sm text-gray-600">Active Tickets</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-3xl font-bold text-green-600 mb-1">{stats.resolvedTickets}</div>
            <div className="text-sm text-gray-600">Resolved Tickets</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-3xl font-bold text-purple-600 mb-1">{stats.accountAge}</div>
            <div className="text-sm text-gray-600">Account Age (days)</div>
          </div>
        </div>
      </div>
    );
  }

  if (role === 'admin') {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="mr-2">📊</span>
          System Statistics
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-indigo-50 rounded-lg">
            <div className="text-3xl font-bold text-indigo-600 mb-1">{stats.totalTickets}</div>
            <div className="text-sm text-gray-600">Total Tickets</div>
          </div>
          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <div className="text-3xl font-bold text-yellow-600 mb-1">{stats.pendingTickets}</div>
            <div className="text-sm text-gray-600">Pending</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-3xl font-bold text-green-600 mb-1">{stats.resolvedTickets}</div>
            <div className="text-sm text-gray-600">Resolved</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-3xl font-bold text-blue-600 mb-1">{stats.avgResolutionTime}</div>
            <div className="text-sm text-gray-600">Avg Resolution (days)</div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default StatsCard;
