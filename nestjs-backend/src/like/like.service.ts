// Node modules
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Types, Model } from 'mongoose';

// Custom components
import { LikePost } from './schemas/like.schema';
import { Post } from '../post/schemas/post.schema';
import { AuthErrors } from '../errors/app.errors';
import { ILikeService } from './like';

@Injectable()
export class LikeService implements ILikeService {
    constructor(
        @InjectModel(LikePost.name) private likeModel: Model<LikePost>,
        @InjectModel(Post.name) private postModel: Model<Post>,
    ) {}

    async likePost(userId: Types.ObjectId, postId: string): Promise<void> {
        const postObjectId = new Types.ObjectId(postId);

        const post = await this.postModel
            .findById(postObjectId)
            .select('likesCount')
            .exec();

        if (!post) {
            throw AuthErrors.InvalidCredentials();
        }

        const existingLike = await this.likeModel
            .findOne({
                postId: postObjectId,
                userId,
            })
            .lean()
            .exec();
        if (existingLike) {
            await this.likeModel.deleteOne({ _id: existingLike._id });
            post.likesCount--;
            await post.save();
        } else {
            await this.likeModel.create({ postId: postObjectId, userId });
            post.likesCount++;
            await post.save();
        }
    }
}
