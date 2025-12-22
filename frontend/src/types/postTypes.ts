export interface PostData {
    _id: string;
    title: string;
    description: string;
    price: number;
    category: string;
    unit: string;
    location: string;
    banner: {
        url: string;
        width: number;
        height: number;
    }[];
    tags: string[];
    author: {
        username: string;
        email: string;
    };
    viewsCount: number;
    likesCount: number;
    commentsCount: number;
    status: 'draft' | 'published';
    createdAt: string;
    isLikedByCurrentUser: boolean;
}
