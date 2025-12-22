export type RegisterDetail = {
    username: string;
    email: string;
    password: string;
};

export type LoginDetail = {
    username: string;
    password: string;
};

export type UpdateUserDetail = {
    username?: string;
    email?: string;
};

export type CreatePostDetail = {
    title: string;
    description?: string;
    price?: number;
    category?: string;
    unit?: string;
    location?: string;
    tags?: string[];
    status?: string;
};
