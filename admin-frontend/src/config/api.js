import axios from 'axios';

const API_URL = 'http://localhost:10000';

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  validateStatus: function (status) {
    return status >= 200 && status < 500; // Handle all status codes except server errors
  }
});

export default api;