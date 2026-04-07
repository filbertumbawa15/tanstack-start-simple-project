import axios from 'axios';

// 1. Buat Instance Utama
export const api = axios.create({
    baseURL: 'https://apidummycrm.transporindo.com', // Base URL API kamu
    timeout: 10000, // Opsional: Batas waktu request 10 detik
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIzNTkiLCJ1c2VyIjp7ImlkIjoiMzU5IiwidXNlcm5hbWUiOiJBRE1JTiIsIm5hbWUiOiJBRE1JTiIsImNhYmFuZ19pZCI6IjEiLCJuYW1hY2FiYW5nIjoiUFVTQVQiLCJtZW1vIjoie1wiS09OU0VQXCI6XCJLT05TRVAzXCJ9Iiwibm9ocCI6IjA4NTIzMzUzNDYwNSIsImVtYWlsIjoiRklMQkVSVFVNQkFXQUBHTUFJTC5DT00iLCJzdGF0dXNha3RpZiI6IjEiLCJtb2RpZmllZGJ5IjoiQURNSU4iLCJrYXJ5YXdhbl9pZCI6OTk5OSwiY3JlYXRlZF9hdCI6IjIwMjQtMDYtMTlUMTU6MzA6MjQuNjIwWiIsInVwZGF0ZWRfYXQiOiIyMDI2LTAyLTExVDAyOjEwOjQ3LjYwM1oiLCJrb2RlbWFya2V0aW5nIjoiIiwiZGV2aWNlIjoiW1wiMzU5XzhiMWYwMGRiZjQzYjllYmQ5ZDU4ZjUwMTY4MTRjNjZhXCIsXCIzNTlfZTJiNzI0YjZkOTE4ZDM3OTNiMzMzMTQ4YWY3Njc4NDBcIixcIjM1OV8zMTE4MTdmZDk4ZTJiODhlMDYyNmNiYjlkYzY0N2ZhOVwiXSIsInN0YXR1c21hcmtldGluZyI6IlNFTklPUiIsInJvbGVfaWQiOlsiMTUiLCIxIl19LCJjYWJhbmdfaWQiOiIxIiwiaWF0IjoxNzczNjMwOTY0LCJleHAiOjE3NzM2MzgxNjR9.hpBL2aZRCCjwfhT8Kwmq9Dp8ALD8qxAszzoaN7xPLQE';

        // Jika token ada, otomatis suntikkan ke header Authorization
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response && error.response.status === 401) {
            console.error('Sesi habis atau Token tidak valid! Silakan login ulang.');
        }

        return Promise.reject(error);
    }
);