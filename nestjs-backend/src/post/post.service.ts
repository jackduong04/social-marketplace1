// Node modules
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Types, Model } from 'mongoose';

// Custom components
import { Post } from './schemas/post.schema';
import { checkLikedPosts, WithLiked } from '../utils/check-liked-post';
import { LikePost } from '../like/schemas/like.schema';

// Types
import { type BannerType, IPostService } from './post';
import { CreatePostDetail } from 'src/utils/types';
import { LeanPost } from './post';

@Injectable()
export class PostService implements IPostService {
    constructor(
        @InjectModel(Post.name) private postModel: Model<Post>,
        @InjectModel(LikePost.name) private likeModel: Model<LikePost>,
    ) {}

    async createPost(
        userId: Types.ObjectId,
        postData: CreatePostDetail,
        banners: BannerType[],
    ): Promise<void> {
        const {
            title,
            description,
            price,
            category,
            unit,
            location,
            tags,
            status,
        } = postData;

        await this.postModel.create({
            title,
            description,
            price,
            category,
            unit,
            location,
            banner: banners,
            tags,
            author: userId,
            status,
        });
    }

    async getAllPosts(userId: Types.ObjectId): Promise<WithLiked<LeanPost>[]> {
        const posts = await this.postModel
            .find()
            .select('-banner.publicId -__v')
            .populate('author', '-createdAt -updatedAt -v')
            .sort({ createdAt: -1 })
            .lean()
            .exec();

        // Query which posts are liked by current user
        return await checkLikedPosts<LeanPost>(posts, userId, this.likeModel);
    }
}
