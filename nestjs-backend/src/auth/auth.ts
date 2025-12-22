// Types
import type { LoginDetail, RegisterDetail } from 'src/utils/types';

export interface IAuthService {
    register(registerData: RegisterDetail): Promise<void>;
    login(
        loginData: LoginDetail,
    ): Promise<{ accessToken: string; refreshToken: string }>;
    refreshToken(refreshToken: string): Promise<string>;
    logout(refreshToken: string): Promise<void>;
}
