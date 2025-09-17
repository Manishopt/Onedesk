import { useNavigate } from 'react-router-dom';

const QuickActions = ({ role }) => {
  const navigate = useNavigate();

  const studentActions = [
    {
      title: 'View My Tickets',
      description: 'Check status of your complaints',
      icon: '📋',
      action: () => navigate('/my-tickets'),
      color: 'bg-blue-500 hover:bg-blue-600',
    },
    {
      title: 'Submit New Ticket',
      description: 'Create a new complaint',
      icon: '➕',
      action: () => navigate('/new-ticket'),
      color: 'bg-green-500 hover:bg-green-600',
    },
    {
      title: 'Account Settings',
      description: 'Update your profile',
      icon: '⚙️',
      action: () => navigate('/settings'),
      color: 'bg-purple-500 hover:bg-purple-600',
    },
  ];

  const adminActions = [
    {
      title: 'Analytics Dashboard',
      description: 'View system analytics',
      icon: '📊',
      action: () => navigate('/admin/dashboard'),
      color: 'bg-blue-500 hover:bg-blue-600',
    },
    {
      title: 'View All Tickets',
      description: 'Manage all complaints',
      icon: '📋',
      action: () => navigate('/admin/tickets'),
      color: 'bg-red-500 hover:bg-red-600',
    },
    {
      title: 'Department Reports',
      description: 'View department statistics',
      icon: '📈',
      action: () => navigate('/admin/reports'),
      color: 'bg-orange-500 hover:bg-orange-600',
    },
    {
      title: 'Manage Users',
      description: 'User administration',
      icon: '👥',
      action: () => navigate('/admin/users'),
      color: 'bg-teal-500 hover:bg-teal-600',
    },
  ];

  const actions = role === 'admin' ? adminActions : studentActions;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <span className="mr-2">🚀</span>
        Quick Actions
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={action.action}
            className={`${action.color} text-white p-4 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition duration-200 ease-in-out text-left`}
          >
            <div className="text-2xl mb-2">{action.icon}</div>
            <h4 className="font-semibold text-sm mb-1">{action.title}</h4>
            <p className="text-xs opacity-90">{action.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
