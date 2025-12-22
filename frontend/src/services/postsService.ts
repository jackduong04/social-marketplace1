// Custom components
import apiAuth from '../api/axiosAuth';

export const getAllPosts = async () => {
    try {
        const res = await apiAuth.get('/post/all');
        return res.data;
    } catch (error) {
        console.log(error);
        return null;
    }
};
