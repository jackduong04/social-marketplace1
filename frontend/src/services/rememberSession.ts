// Custom components
import api from '../api/axios';

export const rememberSession = async () => {
    try {
        const res = await api.post('/auth/refresh-token');
        return res.data;
    } catch (error) {
        return null;
    }
};
