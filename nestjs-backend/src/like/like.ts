// Node modules
import { Types } from 'mongoose';

export interface ILikeService {
    likePost(userId: Types.ObjectId, postId: string): Promise<void>;
}
