import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5001/api' });

API.interceptors.request.use((req) => {
  if (localStorage.getItem('userInfo')) {
    req.headers.Authorization = `Bearer ${JSON.parse(localStorage.getItem('userInfo')).token}`;
  }
  return req;
});

export const login = (formData) => API.post('/auth/login', formData);
export const register = (formData) => API.post('/auth/register', formData);

export const fetchEntries = () => API.get('/entries');
export const createEntry = (newEntry) => API.post('/entries', newEntry);
export const updateEntry = (id, updatedEntry) => API.patch(`/entries/${id}`, updatedEntry);
export const deleteEntry = (id) => API.delete(`/entries/${id}`);