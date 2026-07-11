import axios from 'axios';

const API_URL = 'http://localhost:5001/api/complaints';

// Setup token authorization helper
const getAuthConfig = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  return {
    headers: {
      Authorization: `Bearer ${user?.token}`,
    },
  };
};

export const getComplaints = async () => {
  const response = await axios.get(API_URL, getAuthConfig());
  return response.data;
};

export const createComplaint = async (complaintData) => {
  const response = await axios.post(API_URL, complaintData, getAuthConfig());
  return response.data;
};

export const updateComplaintStatus = async (id, statusData) => {
  const response = await axios.put(`${API_URL}/${id}/status`, statusData, getAuthConfig());
  return response.data;
};

export const getStats = async () => {
  const response = await axios.get(`${API_URL}/stats`, getAuthConfig());
  return response.data;
};
