import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useComplaints from '../hooks/useComplaints';
import DepartmentChart from '../components/charts/DepartmentChart';
import StatusChart from '../components/charts/StatusChart';
import PriorityChart from '../components/charts/PriorityChart';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { getStats } = useComplaints();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is admin
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      if (parsedUser.role !== 'admin') {
        navigate('/dashboard');
        return;
      }
    }

    fetchStats();
  }, [navigate]);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError('');

      const result = await getStats();

      if (result.success) {
        setStats(result.stats);
      } else {
        setError(result.message);
      }
    } catch (error) {
      console.error('Error fetching statistics:', error);
      setError('Failed to load analytics. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const statsCards = stats ? [
    {
      title: 'Total Tickets',
      value: stats.totalTickets,
      color: 'bg-gray-800',
      textColor: 'text-white',
      icon: '📊',
    },
    {
      title: 'Pending',
      value: stats.pending,
      color: 'bg-yellow-500',
      textColor: 'text-white',
      icon: '⏳',
    },
    {
      title: 'In Progress',
      value: stats.inProgress,
      color: 'bg-blue-500',
      textColor: 'text-white',
      icon: '🔄',
    },
    {
      title: 'Resolved',
      value: stats.resolved,
      color: 'bg-green-500',
      textColor: 'text-white',
      icon: '✅',
    },
  ] : [];

  const additionalStats = stats ? [
    {
      title: 'Avg Resolution Time',
      value: `${stats.avgResolutionTime} days`,
      color: 'bg-purple-500',
      textColor: 'text-white',
      icon: '⏱️',
    },
  ] : [];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-gray-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="text-red-500 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Analytics Not Available</h2>
            <p className="text-gray-600 mb-4">{error}</p>
            <div className="flex justify-center space-x-3">
              <button
                onClick={fetchStats}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              >
                Try Again
              </button>
              <button
                onClick={() => navigate('/admin/tickets')}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                View Tickets
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Analytics Dashboard</h1>
              <p className="text-gray-600">Comprehensive insights into ticket management system</p>
            </div>
            <button
              onClick={() => navigate('/admin/tickets')}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
            >
              <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Manage Tickets
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Key Metrics</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {statsCards.map((card, index) => (
              <div
                key={index}
                className={`${card.color} ${card.textColor} rounded-lg p-4 shadow-lg transform hover:scale-105 transition duration-200`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm opacity-90">{card.title}</p>
                    <p className="text-2xl font-bold">{card.value}</p>
                  </div>
                  <div className="text-3xl opacity-80">{card.icon}</div>
                </div>
              </div>
            ))}

            {/* Additional Stat Card */}
            {additionalStats.map((card, index) => (
              <div
                key={`additional-${index}`}
                className={`${card.color} ${card.textColor} rounded-lg p-4 shadow-lg transform hover:scale-105 transition duration-200`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm opacity-90">{card.title}</p>
                    <p className="text-2xl font-bold">{card.value}</p>
                  </div>
                  <div className="text-3xl opacity-80">{card.icon}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Charts Section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Data Visualizations</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <DepartmentChart data={stats?.byDepartment || []} />
            <StatusChart data={stats?.byStatus || []} />
            <PriorityChart data={stats?.byPriority || []} />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/admin/tickets')}
              className="flex items-center justify-center p-4 bg-indigo-50 hover:bg-indigo-100 rounded-lg border border-indigo-200 transition duration-200"
            >
              <div className="text-center">
                <div className="text-2xl mb-2">📊</div>
                <div className="font-medium text-indigo-900">View All Tickets</div>
                <div className="text-sm text-indigo-700">Manage complaints</div>
              </div>
            </button>

            <button
              onClick={() => navigate('/admin/reports')}
              className="flex items-center justify-center p-4 bg-green-50 hover:bg-green-100 rounded-lg border border-green-200 transition duration-200"
            >
              <div className="text-center">
                <div className="text-2xl mb-2">📈</div>
                <div className="font-medium text-green-900">Generate Reports</div>
                <div className="text-sm text-green-700">Department analytics</div>
              </div>
            </button>

            <button
              onClick={() => navigate('/settings')}
              className="flex items-center justify-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg border border-purple-200 transition duration-200"
            >
              <div className="text-center">
                <div className="text-2xl mb-2">⚙️</div>
                <div className="font-medium text-purple-900">System Settings</div>
                <div className="text-sm text-purple-700">Configuration</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
