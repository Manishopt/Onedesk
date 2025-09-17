import api from '../services/api';

export const useComplaints = () => {
  const createComplaint = async (complaintData) => {
    try {
      const response = await api.post('/complaints', complaintData);
      return {
        success: true,
        data: response.data.data,
        message: `Complaint submitted successfully! Ticket number: ${response.data.data.ticketNumber}`,
      };
    } catch (error) {
      console.error('Error creating complaint:', error);
      return {
        success: false,
        message: error.response?.data?.msg || 'Failed to submit complaint. Please try again.',
      };
    }
  };

  const getComplaints = async (params = {}) => {
    try {
      const queryString = new URLSearchParams(params).toString();
      const response = await api.get(`/complaints?${queryString}`);
      return {
        success: true,
        data: response.data.data,
        pagination: response.data.pagination,
      };
    } catch (error) {
      console.error('Error fetching complaints:', error);
      return {
        success: false,
        message: error.response?.data?.msg || 'Failed to load complaints.',
      };
    }
  };

  const getComplaintById = async (id) => {
    try {
      const response = await api.get(`/complaints/${id}`);
      return {
        success: true,
        data: response.data.data,
      };
    } catch (error) {
      console.error('Error fetching complaint:', error);
      return {
        success: false,
        message: error.response?.data?.msg || 'Failed to load complaint.',
      };
    }
  };

  const updateComplaint = async (id, updateData) => {
    try {
      const response = await api.put(`/complaints/${id}`, updateData);
      return {
        success: true,
        data: response.data.data,
        message: 'Complaint updated successfully!',
      };
    } catch (error) {
      console.error('Error updating complaint:', error);
      return {
        success: false,
        message: error.response?.data?.msg || 'Failed to update complaint.',
      };
    }
  };

  const getStats = async () => {
    try {
      const response = await api.get('/complaints/stats');
      return {
        success: true,
        stats: response.data.stats,
      };
    } catch (error) {
      console.error('Error fetching statistics:', error);
      return {
        success: false,
        message: error.response?.data?.msg || 'Failed to load statistics.',
      };
    }
  };

  return {
    createComplaint,
    getComplaints,
    getComplaintById,
    updateComplaint,
    getStats,
  };
};

export default useComplaints;
