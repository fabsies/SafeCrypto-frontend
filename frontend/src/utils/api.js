import axios from 'axios';
import { API_BASE_URL, ENDPOINTS } from '../config/constants';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    },
    timeout: 10000
});

// Request interceptor for debugging
api.interceptors.request.use(
    config => {
        console.log('API Request:', config.method.toUpperCase(), config.url);
        return config;
    },
    error => {
        console.error('API Request Error:', error);
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    response => response,
    error => {
        console.error('API Response Error:', error.response || error);
        return Promise.reject(error);
    }
);

export const analyzeScam = async (data) => {
    try {
        const response = await api.post(ENDPOINTS.ANALYZE, data);
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.message || 'Analysis failed');
    }
};

export const submitReport = async (data) => {
    try {
        const response = await api.post(ENDPOINTS.REPORT, data);
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.message || 'Report submission failed');
    }
};

export const getRecentReports = async (limit = 10) => {
    try {
        const response = await api.get(`${ENDPOINTS.RECENT_REPORTS}?limit=${limit}`);
        return response.data;
    } catch (error) {
        throw new Error('Failed to fetch recent reports');
    }
};

export const getKnowledgeData = async () => {
    try {
        const response = await api.get(ENDPOINTS.KNOWLEDGE);
        return response.data;
    } catch (error) {
        throw new Error('Failed to fetch knowledge data');
    }
};

export const getStats = async () => {
    try {
        const response = await api.get(ENDPOINTS.STATS);
        return response.data;
    } catch (error) {
        throw new Error('Failed to fetch statistics');
    }
};

export default api;