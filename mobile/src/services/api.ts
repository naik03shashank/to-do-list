import axios from 'axios';
import { store } from '../store/store';

// Replace with your local machine IP or localhost if using ADB reverse
// Android Emulator uses 10.0.2.2 for localhost
export const API_URL = 'http://10.0.2.2:3000';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        const token = store.getState().auth.token;
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
