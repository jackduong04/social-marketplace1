// Custom components
import apiAuth from '../api/axiosAuth';

export const logout = async () => {
    try {
        await apiAuth.post('/auth/logout', {});
        return { success: true };
    } catch (error) {
        return {
            success: false,
            message: 'Logout failed. Please try again later',
        };
    }
};
