import axios from 'axios';
import { API_BASE_URL, ENDPOINTS } from '../config/constants';
import { mockAnalyzeResult, mockRecentReports, mockStats } from './mockData';

// FLAG: Set this to true to force Mock Mode (e.g. for demos without backend)
// You can also control this via .env with VITE_USE_MOCKS=true
const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === 'true' || true;

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    },
    timeout: 10000
});

// Helper to simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Request interceptor
api.interceptors.request.use(
    config => {
        if (!USE_MOCKS) console.log('API Request:', config.method.toUpperCase(), config.url);
        return config;
    },
    error => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
    response => response,
    error => {
        if (!USE_MOCKS) console.error('API Response Error:', error.response || error);
        return Promise.reject(error);
    }
);

export const analyzeScam = async (data) => {
    if (USE_MOCKS) {
        await delay(1500); // Simulate processing time
        return mockAnalyzeResult(data.url);
    }

    try {
        const response = await api.post(ENDPOINTS.ANALYZE, data);
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.message || 'Analysis failed');
    }
};

export const submitReport = async (data) => {
    if (USE_MOCKS) {
        await delay(1000);
        return { message: "Report submitted successfully", report_id: "mock-123" };
    }

    try {
        const response = await api.post(ENDPOINTS.REPORT, data);
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.message || 'Report submission failed');
    }
};

export const getRecentReports = async (limit = 10) => {
    if (USE_MOCKS) {
        await delay(600);
        return { reports: mockRecentReports.slice(0, limit) };
    }

    try {
        const response = await api.get(`${ENDPOINTS.RECENT_REPORTS}?limit=${limit}`);
        return response.data;
    } catch (error) {
        throw new Error('Failed to fetch recent reports');
    }
};

export const getKnowledgeData = async () => {
    // Knowledge data is already hardcoded in the component for now, 
    // but if we move it back to API, we'd mock it here.
    try {
        const response = await api.get(ENDPOINTS.KNOWLEDGE);
        return response.data;
    } catch (error) {
        // Fallback or error
        throw new Error('Failed to fetch knowledge data');
    }
};

export const getStats = async () => {
    if (USE_MOCKS) {
        await delay(500);
        return mockStats;
    }

    try {
        const response = await api.get(ENDPOINTS.STATS);
        return response.data;
    } catch (error) {
        throw new Error('Failed to fetch statistics');
    }
};

export default api;