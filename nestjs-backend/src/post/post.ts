// Node modules
import { Types } from 'mongoose';

// Custom components
import { WithLiked } from '../utils/check-liked-post';
import { Post } from './schemas/post.schema';

// Types
import type { CreatePostDetail } from 'src/utils/types';

export type LeanPost = Post & { _id: Types.ObjectId };

export interface BannerType {
    publicId: string | undefined;
    url: string | undefined;
    width: number | undefined;
    height: number | undefined;
}

export interface IPostService {
    createPost(
        userId: Types.ObjectId,
        postData: CreatePostDetail,
        banners: BannerType[],
    ): Promise<void>;
    getAllPosts(userId: Types.ObjectId): Promise<WithLiked<LeanPost>[]>;
}
