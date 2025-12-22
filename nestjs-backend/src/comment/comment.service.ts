// Node modules
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

// Custom components
import { CommentPost } from './schemas/comment.schema';
import { Post } from '../post/schemas/post.schema';
import { AuthErrors } from '../errors/app.errors';
import { ICommentService } from './comment';

@Injectable()
export class CommentService implements ICommentService {
    constructor(
        @InjectModel(CommentPost.name) private commentModel: Model<CommentPost>,
        @InjectModel(Post.name) private postModel: Model<Post>,
    ) {}

    async commentPost(
        userId: Types.ObjectId,
        postId: string,
        content: string,
    ): Promise<{ comment: CommentPost }> {
        const postObjectId = new Types.ObjectId(postId);

        const post = await this.postModel
            .findById(postObjectId)
            .select('commentsCount')
            .exec();
        if (!post) {
            throw AuthErrors.InvalidCredentials();
        }

        const comment = await this.commentModel.create({
            postId: postObjectId,
            userId,
            content,
        });

        post.commentsCount++;
        await post.save();

        return { comment };
    }

    async getPostComment(postId: string): Promise<{ comments: CommentPost[] }> {
        const postObjectId = new Types.ObjectId(postId);

        const post = await this.postModel
            .findById(postObjectId)
            .select('_id')
            .lean()
            .exec();
        if (!post) {
            throw AuthErrors.InvalidCredentials();
        }

        const comments = await this.commentModel
            .find({ postId: post._id })
            .populate('userId', 'username')
            .sort({ createdAt: -1 })
            .lean()
            .exec();

        return { comments };
    }
}
