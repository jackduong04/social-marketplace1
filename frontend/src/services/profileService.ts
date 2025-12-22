// Custom components
import apiAuth from '../api/axiosAuth';

// Types
import type { UserData } from '../types/userTypes';

export const getMyProfile = async (): Promise<UserData> => {
    const res = await apiAuth.get('/user/me');
    return res.data;
};
