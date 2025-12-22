// Custom components
import apiAuth from '../api/axiosAuth';

export interface Comment {
    _id: string;
    content: string;
    userId: {
        username: string;
    };
    createdAt?: string;
}

export interface PostCommentResponse {
    comment: Comment;
}

export interface GetCommentsResponse {
    comments: Comment[];
}

export const commentService = {
    // Create a new comment on a post
    createComment: async (
        postId: string,
        content: string,
    ): Promise<PostCommentResponse> => {
        const response = await apiAuth.post(`/comment/${postId}`, {
            content,
        });
        return response.data;
    },

    // Get all comments for a post
    getPostComments: async (postId: string): Promise<GetCommentsResponse> => {
        const response = await apiAuth.get(`/comment/${postId}`);
        return response.data;
    },
};
