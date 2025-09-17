import { useState } from 'react';
import UpdateStatusForm from './forms/UpdateStatusForm';

const TicketDetailCard = ({ complaint, role, onUpdate }) => {
  const [showEditForm, setShowEditForm] = useState(false);
  const [showStatusForm, setShowStatusForm] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'In-Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Resolved':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Low':
        return 'bg-gray-100 text-gray-800';
      case 'Medium':
        return 'bg-orange-100 text-orange-800';
      case 'High':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleStatusUpdate = (updatedComplaint) => {
    onUpdate(updatedComplaint);
    setShowStatusForm(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-white">
            <h2 className="text-xl font-bold">{complaint.title}</h2>
            <p className="text-indigo-100">Ticket #{complaint.ticketNumber}</p>
          </div>
          <div className="flex items-center space-x-3">
            <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(complaint.status)}`}>
              {complaint.status}
            </span>
            <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${getPriorityColor(complaint.priority)}`}>
              {complaint.priority}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Description</h3>
              <p className="mt-2 text-gray-900 whitespace-pre-wrap">{complaint.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Department</h3>
                <p className="mt-1 text-gray-900">{complaint.department}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Priority</h3>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full mt-1 ${getPriorityColor(complaint.priority)}`}>
                  {complaint.priority}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Created</h3>
                <p className="mt-1 text-gray-900 text-sm">{formatDate(complaint.createdAt)}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Last Updated</h3>
                <p className="mt-1 text-gray-900 text-sm">{formatDate(complaint.updatedAt)}</p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {role === 'admin' && complaint.user && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Submitted By</h3>
                <div className="mt-2 bg-gray-50 rounded-lg p-3">
                  <p className="text-gray-900 font-medium">{complaint.user.name}</p>
                  <p className="text-gray-600 text-sm">{complaint.user.email}</p>
                  <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 mt-1">
                    {complaint.user.role}
                  </span>
                </div>
              </div>
            )}

            {/* Attachments */}
            {complaint.attachments && complaint.attachments.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Attachments</h3>
                <div className="mt-2 space-y-2">
                  {complaint.attachments.map((attachment, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center space-x-2">
                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                        </svg>
                        <span className="text-sm text-gray-700">Attachment {index + 1}</span>
                      </div>
                      <a
                        href={attachment}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 hover:text-indigo-500 text-sm font-medium"
                      >
                        Download
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Rating and Feedback (if resolved) */}
            {complaint.status === 'Resolved' && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Resolution</h3>
                <div className="mt-2 bg-green-50 rounded-lg p-3">
                  {complaint.rating && (
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-sm text-gray-600">Rating:</span>
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg
                            key={star}
                            className={`h-4 w-4 ${star <= complaint.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                        <span className="ml-2 text-sm text-gray-600">({complaint.rating}/5)</span>
                      </div>
                    </div>
                  )}
                  {complaint.feedback && (
                    <div>
                      <span className="text-sm text-gray-600">Feedback:</span>
                      <p className="mt-1 text-sm text-gray-900">{complaint.feedback}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex justify-end space-x-3">
            {role === 'student' && complaint.status === 'Pending' && (
              <button
                onClick={() => setShowEditForm(!showEditForm)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                {showEditForm ? 'Cancel Edit' : 'Edit Complaint'}
              </button>
            )}

            {role === 'student' && complaint.status !== 'Pending' && (
              <div className="text-sm text-gray-500 italic">
                This ticket can no longer be edited as it is {complaint.status.toLowerCase()}.
              </div>
            )}

            {role === 'admin' && (
              <button
                onClick={() => setShowStatusForm(!showStatusForm)}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              >
                <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Update Status
              </button>
            )}
          </div>
        </div>

        {/* Edit Form for Students */}
        {showEditForm && role === 'student' && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-900 mb-3">Edit Description</h4>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                rows={4}
                placeholder="Update your complaint description..."
                defaultValue={complaint.description}
              />
              <div className="mt-3 flex justify-end space-x-3">
                <button
                  onClick={() => setShowEditForm(false)}
                  className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button className="px-3 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Status Update Form for Admins */}
        {showStatusForm && role === 'admin' && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <UpdateStatusForm
              complaint={complaint}
              onUpdate={handleStatusUpdate}
              onCancel={() => setShowStatusForm(false)}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketDetailCard;
