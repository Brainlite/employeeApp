import axios from 'axios';
import type { Employee } from './types/Employee';
import type { LoginRequest, LoginResponse } from './types/Auth';

//TODO: move to env file
const API_BASE_URL = 'https://localhost:56690/api';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
            console.log('Request with token:', config.method?.toUpperCase(), config.url);
        } else {
            console.warn('No token found for request:', config.method?.toUpperCase(), config.url);
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('username');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export const authApi = {
    login: async (credentials: LoginRequest): Promise<LoginResponse> => {
        const { data } = await apiClient.post<LoginResponse>('/Auth/login', credentials);
        return data;
    },
};

export const employeeApi = {
    getAll: async (): Promise<Employee[]> => {
        const { data } = await apiClient.get<Employee[]>('/Employees');
        return data;
    },

    getById: async (id: number): Promise<Employee> => {
        const { data } = await apiClient.get<Employee>(`/Employees/${id}`);
        return data;
    },
    create: async (employee: Omit<Employee, 'id'>): Promise<Employee> => {
        const { data } = await apiClient.post<Employee>('/Employees', employee);
        return data;
    },

    update: async (id: number, employee: Employee): Promise<void> => {
        await apiClient.put(`/Employees/${id}`, employee);
    },
    delete: async (id: number): Promise<void> => {
        await apiClient.delete(`/Employees/${id}`);
    },
};