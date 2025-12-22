// Node modules
import axios from 'axios';

// Custom components
import api from './axios';

// This instance for protected API requests
const apiAuth = axios.create({
    baseURL: 'http://localhost:3000',
    withCredentials: true,
});

// Pass setAccessToken to interceptor manually (because not within React)
let setAccessTokenFn: ((token: string) => void) | null = null;
export const attachAccessTokenHandler = (
    setAccessToken: (token: string) => void,
) => {
    setAccessTokenFn = setAccessToken;
};

let forceLogoutFn: (() => void) | null = null;
export const attachForceLogoutHandler = (forceLogout: () => void) => {
    forceLogoutFn = forceLogout;
};

let currentAccessToken: string | null = null;
export const getAccessTokenInAxios = (token: string | null) => {
    currentAccessToken = token;
};

// Request intercept: Auto attach Authorization header on request send
apiAuth.interceptors.request.use(
    (config) => {
        if (!config.headers.Authorization) {
            config.headers.Authorization = `Bearer ${currentAccessToken}`;
        }
        return config;
    },
    (error) => Promise.reject(error),
);

// Intercept 401 errors and try to refresh the token
apiAuth.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // Avoid infinite loop
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const refreshRes = await api.post('/auth/refresh-token');
                const newAccessToken = refreshRes.data.accessToken;

                // Save new access token
                setAccessTokenFn?.(newAccessToken);

                // Retry original request with new token
                originalRequest.headers['Authorization'] =
                    `Bearer ${newAccessToken}`;
                return apiAuth(originalRequest);
            } catch (refreshError: any) {
                alert(
                    'Your session has expired. Please log in again to continue',
                );
                // Trigger logout if refresh fails
                forceLogoutFn?.();
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    },
);

export default apiAuth;
