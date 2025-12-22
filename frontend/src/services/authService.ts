// Custom components
import api from '../api/axios';

export interface LoginData {
    username: string;
    password: string;
}

export interface SignupData {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export interface AuthResponse {
    accessToken?: string;
    success: boolean;
    message: string;
}

class AuthService {
    async login(data: LoginData): Promise<AuthResponse> {
        try {
            const response = await api.post('/auth/login', data);

            return response.data;
        } catch (error: any) {
            return {
                success: false,
                message: error.response?.data?.message || 'Login failed',
            };
        }
    }

    async signup(data: SignupData): Promise<AuthResponse> {
        try {
            // Exclude confirmPassword before sending to backend
            const { confirmPassword, ...signupData } = data;
            const response = await api.post('/auth/register', signupData);

            return response.data;
        } catch (error: any) {
            return {
                success: false,
                message: error.response?.data?.message || 'Login failed',
            };
        }
    }
}

export const authService = new AuthService();
