// Node modules
import { Model, Types } from 'mongoose';

// Custom components
import { LikePost } from '../like/schemas/like.schema';

export type WithLiked<T> = T & { isLikedByCurrentUser: boolean };

export async function checkLikedPosts<T extends { _id: Types.ObjectId }>(
    posts: T[],
    userId: Types.ObjectId,
    likeModel: Model<LikePost>,
): Promise<WithLiked<T>[]> {
    const postIds = posts.map((p) => p._id);

    const likedPosts = await likeModel
        .find({
            userId,
            postId: { $in: postIds },
        })
        .select('postId')
        .lean()
        .exec();

    const likedIds = new Set(likedPosts.map((l) => l.postId.toString()));

    // Append isLikedByCurrentUser
    const enrichedPosts = posts.map((post) => ({
        ...post,
        isLikedByCurrentUser: likedIds.has(post._id.toString()),
    }));

    return enrichedPosts;
}
