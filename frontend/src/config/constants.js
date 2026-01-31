export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const RISK_COLORS = {
    red: {
        bg: 'bg-red-50',
        border: 'border-red-500',
        text: 'text-red-700',
        badge: 'bg-red-600'
    },
    orange: {
        bg: 'bg-amber-50',
        border: 'border-amber-500',
        text: 'text-amber-800',
        badge: 'bg-amber-600'
    },
    yellow: {
        bg: 'bg-amber-50',
        border: 'border-amber-500',
        text: 'text-amber-800',
        badge: 'bg-amber-600'
    },
    green: {
        bg: 'bg-green-50',
        border: 'border-green-500',
        text: 'text-green-700',
        badge: 'bg-green-600'
    }
};

export const ENDPOINTS = {
    ANALYZE: '/analyze',
    REPORT: '/report',
    RECENT_REPORTS: '/reports/recent',
    KNOWLEDGE: '/knowledge',
    STATS: '/reports/stats'
};