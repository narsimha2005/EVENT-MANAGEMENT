import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login:    (data) => api.post('/auth/login', data),
};

export const eventAPI = {
  getAll:  ()         => api.get('/events'),
  getById: (id)       => api.get(`/events/${id}`),
  create:  (data)     => api.post('/events', data),
  update:  (id, data) => api.put(`/events/${id}`, data),
  delete:  (id)       => api.delete(`/events/${id}`),
};

export const bookingAPI = {
  create:    (data)   => api.post('/bookings', data),
  getByUser: (userId) => api.get(`/bookings/user/${userId}`),
  getAll:    ()       => api.get('/bookings'),
  cancel:    (id)     => api.put(`/bookings/${id}/cancel`),
};

export default api;
