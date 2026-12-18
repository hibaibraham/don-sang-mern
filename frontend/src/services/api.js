import axios from 'axios';
import { store } from '../redux/store';
import { logout } from '../redux/authSlice';

// L'adresse de l'API vient du fichier .env (VITE_API_URL)
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

// 1. Intercepteur de requête : exécuté automatiquement avant chaque requête HTTP
api.interceptors.request.use((config) => {
    const token =
        store.getState().auth.token || localStorage.getItem('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config; // Indispensable : retourne la configuration modifiée à Axios
});

// 2. Intercepteur de réponse : si le jeton a expiré (401), on ferme la session
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401 && store.getState().auth.token) {
            store.dispatch(logout());
        }
        return Promise.reject(error);
    }
);

export default api;
