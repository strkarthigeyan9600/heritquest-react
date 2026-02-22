import axios from 'axios';

const API = axios.create({ baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api' });

// Attach token if present
API.interceptors.request.use(config => {
	const token = localStorage.getItem('token');
	if (token) config.headers.Authorization = `Bearer ${token}`;
	return config;
});

export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);
export const fetchPlaces = (params) => API.get('/places', { params });
export const fetchPlace = (id) => API.get(`/places/${id}`);
export const chat = (payload) => API.post('/chat', payload);
export const recommendations = (userId) => API.get(`/recommendations/${userId}`);

export default API;
