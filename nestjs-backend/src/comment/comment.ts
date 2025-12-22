// Node modules
import { Types } from 'mongoose';

// Custom components
import { CommentPost } from './schemas/comment.schema';

export interface ICommentService {
    commentPost(
        userId: Types.ObjectId,
        postId: string,
        content: string,
    ): Promise<{ comment: CommentPost }>;
    getPostComment(postId: string): Promise<{ comments: CommentPost[] }>;
}
