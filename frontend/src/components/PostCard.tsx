// Node modules
import { useState } from 'react';

// Custom components
import { PostDetailModal } from './PostDetailModal';
import apiAuth from '../api/axiosAuth';
import { commentService, type Comment } from '../services/commentService';
import { formatTimeAgo } from '../utils/dateUtils';
import { useAuth } from '../contexts/AuthContext';

// Types
import type { PostData } from '../types/postTypes';

// Assets
import defaultUser from '../assets/default-user.png';

export const PostCard = ({ post }: { post: PostData }) => {
    const { currentUserData } = useAuth();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Like related state
    const [isLiked, setIsLiked] = useState(post.isLikedByCurrentUser);
    const [likeCount, setLikeCount] = useState(post.likesCount || 0);
    const [likeLoading, setLikeLoading] = useState(false);

    // Comment related state
    const [commentCount, setCommentCount] = useState(post.commentsCount || 0);
    const [isCommentsOpen, setIsCommentsOpen] = useState(false);
    const [comments, setComments] = useState<Comment[]>([]);
    const [commentText, setCommentText] = useState('');
    const [commentsLoading, setCommentsLoading] = useState(false);
    const [submittingComment, setSubmittingComment] = useState(false);

    // Get images array from post
    const images = post.banner.map((b) => b.url);

    // Detect if this is a post with no banner
    const isPostNoImg = post.banner.length === 0;

    const handleLike = async () => {
        if (likeLoading) return;
        setLikeLoading(true);

        // Optimistic mode
        const prevLiked = isLiked;
        if (isLiked) {
            setIsLiked(false);
        } else {
            setIsLiked(true);
        }

        try {
            await apiAuth.post(`like/post/${post._id}`);
            if (prevLiked) {
                setLikeCount((prev) => prev - 1);
            } else {
                setLikeCount((prev) => prev + 1);
            }
        } catch (error) {
            setIsLiked(prevLiked);
            console.log(error);
            alert('An error has happened. Please try again later.');
        } finally {
            setLikeLoading(false);
        }
    };

    function handleMessage() {
        alert('Opening private message with seller...');
    }

    const loadComments = async () => {
        setCommentsLoading(true);
        try {
            const response = await commentService.getPostComments(post._id);
            setComments(response.comments);
        } catch (error) {
            console.error('Error loading comments:', error);
            alert('Failed to load comments. Please try again.');
        } finally {
            setCommentsLoading(false);
        }
    };

    const handleSubmitComment = async () => {
        if (!commentText.trim() || submittingComment) return;
        setSubmittingComment(true);

        try {
            const response = await commentService.createComment(
                post._id,
                commentText.trim(),
            );
            setComments((prev) => [response.comment, ...prev]);
            setCommentCount((prev) => prev + 1);
            setCommentText('');
            loadComments();
        } catch (error) {
            console.error('Error submitting comment:', error);
            alert('Failed to post comment. Please try again.');
        } finally {
            setSubmittingComment(false);
        }
    };

    function toggleComments() {
        setIsCommentsOpen(!isCommentsOpen);
        if (!isCommentsOpen) {
            loadComments();
        }
    }

    function handleViewDetails() {
        setIsModalOpen(true);
    }

    function closeModal() {
        setIsModalOpen(false);
    }

    function nextImage() {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }

    function prevImage() {
        setCurrentImageIndex(
            (prev) => (prev - 1 + images.length) % images.length,
        );
    }

    return (
        <div className="my-6 w-full max-w-lg mx-auto bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
            {/* Header */}
            <div className="flex justify-between items-center p-4">
                <div className="flex gap-3 items-center">
                    <div className="relative">
                        <img
                            className="w-12 h-12 rounded-full object-cover"
                            src={defaultUser}
                            alt=""
                        />
                    </div>
                    <div>
                        <h2 className="font-semibold text-gray-900">
                            {post.author.username}
                        </h2>
                        <p className="text-xs text-gray-500">{post.location}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">10km</span>
                    <button className="text-gray-400 hover:text-gray-600">
                        <svg
                            className="w-5 h-5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Content */}
            {isPostNoImg && (
                <div className="px-4">
                    <div>
                        <span className="font-semibold text-gray-900">
                            {post.author.username}
                        </span>
                        <span className="text-gray-700 ml-2">{post.title}</span>
                    </div>
                    {post.description && (
                        <p className="text-gray-700 mt-1">{post.description}</p>
                    )}
                    {post.price && (
                        <p className="text-green-600 font-bold mt-1">
                            ${post.price}
                        </p>
                    )}
                </div>
            )}

            {/* Image */}
            {images.length !== 0 && (
                <div className="relative group">
                    <img
                        className="w-full h-80 object-cover"
                        src={images[currentImageIndex]}
                        alt=""
                    />

                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                    {/* Image navigation dots - only show if more than 1 image */}
                    {images.length > 1 && (
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                            {images.map((_: any, index: number) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentImageIndex(index)}
                                    className={`w-2 h-2 rounded-full shadow-sm transition-colors ${
                                        index === currentImageIndex
                                            ? 'bg-white'
                                            : 'bg-white/60'
                                    }`}
                                />
                            ))}
                        </div>
                    )}

                    {/* Navigation arrows - only show if more than 1 image */}
                    {images.length > 1 && (
                        <>
                            <button
                                onClick={prevImage}
                                className={`
                                    absolute left-3 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-black/30 rounded-full
                                    flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity
                                `}
                            >
                                <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                    />
                                </svg>
                            </button>
                            <button
                                onClick={nextImage}
                                className={`
                                    absolute right-3 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-black/30 rounded-full
                                    flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity
                                `}
                            >
                                <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 5l7 7-7 7"
                                    />
                                </svg>
                            </button>
                        </>
                    )}

                    {/* Price tag - only show for posts with banner */}
                    {!isPostNoImg && (
                        <div className="absolute top-4 right-0 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-l-xl flex flex-col opacity-75 items-end">
                            <span className="font-bold text-gray-900">{`$${post.price}`}</span>
                            <span className="font-bold text-gray-900">
                                {post.category}
                            </span>
                            <span className="font-bold text-gray-900 text-left">
                                {post.unit}
                            </span>
                        </div>
                    )}
                </div>
            )}

            {/* Actions */}
            <div className="p-4">
                <div className="flex justify-between items-center mb-3">
                    <div className="flex gap-4">
                        <button
                            onClick={handleLike}
                            className={`transition-all ${isLiked ? 'text-red-500 scale-110' : 'text-gray-700 hover:text-red-500'}`}
                        >
                            <svg
                                className="w-6 h-6"
                                fill={isLiked ? 'currentColor' : 'none'}
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                />
                            </svg>
                        </button>
                        <button
                            onClick={toggleComments}
                            className="text-gray-700 hover:text-blue-500 transition-colors flex items-center gap-1"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d={`
                                        M8 12h.01M12 12h.01M16 12h.01M21 12c0
                                        4.418-4.03 8-9 8a9.863 9.863
                                        0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042
                                        3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z
                                    `}
                                />
                            </svg>
                        </button>
                        <button className="text-gray-700 hover:text-blue-500 transition-colors">
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d={`
                                        M8.684 13.342C8.886 12.938 9 12.482
                                        9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3
                                        0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3
                                        3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3
                                        3 0 105.367 2.684 3 3 0 00-5.367-2.684z
                                    `}
                                />
                            </svg>
                        </button>
                    </div>
                    <button className="text-gray-700 hover:text-gray-900 transition-colors">
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                            />
                        </svg>
                    </button>
                </div>

                {/* Likes and description - only for posts with banner */}
                {!isPostNoImg && (
                    <div className="mb-3">
                        <p className="text-sm font-semibold text-gray-900 mb-1">
                            {likeCount} likes
                        </p>
                        <div>
                            <span className="font-semibold text-gray-900">
                                {post.author.username}
                            </span>
                            <span className="text-gray-700 ml-2">
                                {post.title}
                            </span>
                        </div>
                        {post.description && (
                            <p className="text-gray-700 mt-1">
                                {post.description}
                            </p>
                        )}
                    </div>
                )}

                {/* Likes count for posts without banner */}
                {isPostNoImg && (
                    <div className="mb-3">
                        <p className="text-sm font-semibold text-gray-900">
                            {likeCount} likes
                        </p>
                    </div>
                )}

                {/* Comments preview */}
                <div className="mb-3 space-y-1">
                    {isCommentsOpen && (
                        <div className="space-y-2">
                            {commentsLoading ? (
                                <div className="text-sm text-gray-500">
                                    Loading comments...
                                </div>
                            ) : comments.length > 0 ? (
                                comments.slice(0, 5).map((comment) => (
                                    <div
                                        key={comment._id}
                                        className="text-sm space-y-1"
                                    >
                                        <div>
                                            <span className="font-semibold text-gray-900">
                                                {comment.userId.username
                                                    ? comment.userId.username
                                                    : currentUserData?.username}
                                            </span>
                                            <span className="text-gray-700 ml-2">
                                                {comment.content}
                                            </span>
                                        </div>
                                        <div className="text-xs text-gray-500 ml-0">
                                            {comment.createdAt
                                                ? formatTimeAgo(
                                                      comment.createdAt,
                                                  )
                                                : 'error'}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-sm text-gray-500">
                                    No comments yet. Be the first to comment!
                                </div>
                            )}
                            {comments.length > 5 && (
                                <button className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                                    View all {commentCount} comments
                                </button>
                            )}
                        </div>
                    )}
                    <button
                        onClick={toggleComments}
                        className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                    >
                        {isCommentsOpen ? 'Hide' : 'View all'} {commentCount}{' '}
                        comment{commentCount >= 2 ? 's' : ''}
                    </button>
                </div>

                <p className="text-xs text-gray-500 mb-3">
                    {post.createdAt ? formatTimeAgo(post.createdAt) : 'error'}
                </p>

                {/* Contact buttons */}
                <div className="mb-3 flex gap-2">
                    <button
                        onClick={handleMessage}
                        className={`
                            flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium
                            hover:bg-blue-700 transition-colors flex items-center justify-center gap-2
                        `}
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d={`
                                    M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03
                                    8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042
                                    3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z
                                `}
                            />
                        </svg>
                        Message Seller
                    </button>

                    <button
                        onClick={handleViewDetails}
                        className={`
                            flex-1 bg-gray-100 text-gray-800 py-3 px-4 rounded-lg font-medium
                            hover:bg-gray-200 transition-colors flex items-center justify-center gap-2
                        `}
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                            />
                        </svg>
                        View Details
                    </button>
                </div>

                {/* Add comment section */}
                {isCommentsOpen && (
                    <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                        <div className="flex gap-2 items-center">
                            <img
                                className="w-10 h-10 rounded-full object-cover"
                                src={defaultUser}
                                alt=""
                            />
                            <div className="flex-1">
                                <input
                                    type="text"
                                    value={commentText}
                                    onChange={(e) =>
                                        setCommentText(e.target.value)
                                    }
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !e.shiftKey) {
                                            e.preventDefault();
                                            handleSubmitComment();
                                        }
                                    }}
                                    placeholder="Write a comment..."
                                    className={`
                                        w-full bg-white border border-gray-200 rounded-full px-3 py-2
                                        text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                    `}
                                    disabled={submittingComment}
                                />
                            </div>
                            <button
                                onClick={handleSubmitComment}
                                disabled={
                                    !commentText.trim() || submittingComment
                                }
                                className={`
                                    text-blue-600 font-semibold text-sm px-3 py-2 hover:bg-blue-50
                                    rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed
                                `}
                            >
                                {submittingComment ? 'Posting...' : 'Post'}
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Product Details Modal */}
            <PostDetailModal
                isOpen={isModalOpen}
                onClose={closeModal}
                post={post}
                isLiked={isLiked}
                handleLike={() => handleLike()}
                likeCount={likeCount}
            />
        </div>
    );
};
