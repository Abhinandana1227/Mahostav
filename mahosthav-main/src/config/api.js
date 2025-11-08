// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  // Auth endpoints
  SIGNUP: `${API_BASE_URL}/auth/signup`,
  LOGIN: `${API_BASE_URL}/auth/login`,
  ADMIN_LOGIN: `${API_BASE_URL}/auth/admin/login`,
  PROFILE: `${API_BASE_URL}/auth/profile`,

  // Registration endpoints
  SUBMIT_REGISTRATION: `${API_BASE_URL}/registration/submit`,
  MY_REGISTRATIONS: (mhId) => `${API_BASE_URL}/registration/my-registrations/${mhId}`,
  SUBMIT_TEAM: `${API_BASE_URL}/registration/team/submit`,
  MY_TEAM_REGISTRATIONS: (mhId) => `${API_BASE_URL}/registration/team/my-registrations/${mhId}`,

  // Admin endpoints
  ADMIN_REGISTRATIONS: `${API_BASE_URL}/admin/registrations`,
  MARK_AS_PAID: (id) => `${API_BASE_URL}/admin/registrations/${id}/mark-paid`,
  ADMIN_TEAM_REGISTRATIONS: `${API_BASE_URL}/admin/team-registrations`,
  MARK_TEAM_AS_PAID: (id) => `${API_BASE_URL}/admin/team-registrations/${id}/mark-paid`,
  ADMIN_STATS: `${API_BASE_URL}/admin/stats`,
  SEARCH_USERS: `${API_BASE_URL}/admin/search-users`
};

// Helper function to make API calls
export const apiCall = async (url, options = {}) => {
  try {
    const token = localStorage.getItem('token');
    
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export default API_BASE_URL;
