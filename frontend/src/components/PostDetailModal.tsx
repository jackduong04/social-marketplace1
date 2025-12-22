// Node modules
import { useState, useEffect } from 'react';

// Custom components
import { commentService, type Comment } from '../services/commentService';
import { formatTimeAgo } from '../utils/dateUtils';

// Types
import type { PostData } from '../types/postTypes';

// Assets
import defaultUser from '../assets/default-user.png';

interface PostDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    post: PostData;
    isLiked: boolean;
    handleLike: () => void;
    likeCount: number;
}

export const PostDetailModal = ({
    isOpen,
    onClose,
    post,
    isLiked,
    handleLike,
    likeCount,
}: PostDetailModalProps) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Comment related state
    const [comments, setComments] = useState<Comment[]>([]);
    const [commentText, setCommentText] = useState('');
    const [commentsLoading, setCommentsLoading] = useState(false);
    const [submittingComment, setSubmittingComment] = useState(false);

    useEffect(() => {
        if (isOpen) {
            // Prevent body scrolling when modal is open
            document.body.style.overflow = 'hidden';
            // Load comments when modal opens
            loadComments();
        } else {
            // Restore body scrolling when modal is closed
            document.body.style.overflow = 'unset';
            // Reset comments state when modal closes
            setComments([]);
            setCommentText('');
        }

        // Cleanup function to restore scrolling when component unmounts
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const images = post.banner.map((b) => b.url);

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentImageIndex(
            (prev) => (prev - 1 + images.length) % images.length,
        );
    };

    // Comment functions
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
            setCommentText('');
            loadComments();
        } catch (error) {
            console.error('Error submitting comment:', error);
            alert('Failed to post comment. Please try again.');
        } finally {
            setSubmittingComment(false);
        }
    };

    const handleMessage = () => {
        alert('Opening private message with seller...');
    };

    const handleBackdropClick = (e: React.MouseEvent) => {
        // Close modal only if clicking on the backdrop (not the modal content)
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div
            className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={handleBackdropClick}
        >
            {/* Seller information */}
            <div className="bg-white rounded-lg w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
                <div className="sticky top-0 z-10 w-full flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <img
                        src={defaultUser}
                        alt={post.author.username}
                        className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                        <h3 className="font-semibold text-gray-900">
                            {post.author.username}
                        </h3>
                        <p className="text-sm text-gray-500">{post.location}</p>
                    </div>
                </div>

                <div
                    className={`grid ${images.length !== 0 ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'} gap-6 p-6`}
                >
                    {/* Details Section */}
                    <div className="space-y-6">
                        {/* Title and Price */}
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 mb-2">
                                {post.title}
                            </h1>
                            <p className="text-3xl font-bold text-green-600">{`$${post.price ? post.price : 0}`}</p>
                        </div>

                        {/* Basic Info */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <span className="text-sm font-medium text-gray-500">
                                    Category
                                </span>
                                <p className="text-gray-900">
                                    {post.category
                                        ? post.category
                                        : 'Not Given'}
                                </p>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-gray-500">
                                    Unit
                                </span>
                                <p className="text-gray-900">
                                    {post.unit ? post.unit : 'Not Given'}
                                </p>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-gray-500">
                                    Location
                                </span>
                                <p className="text-gray-900">
                                    {post.location
                                        ? post.location
                                        : 'Not Given'}
                                </p>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-gray-500">
                                    Likes
                                </span>
                                <p className="text-gray-900">
                                    {likeCount} likes
                                </p>
                            </div>
                        </div>

                        {/* Description */}
                        {post.description && (
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                    Description
                                </h3>
                                <p className="text-gray-700 leading-relaxed">
                                    {post.description}
                                </p>
                            </div>
                        )}

                        {/* Tags */}
                        {post.tags && post.tags.length > 0 && (
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                    Tags
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {post.tags.map((tag, index) => (
                                        <span
                                            key={index}
                                            className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Posted Time */}
                        {post.createdAt && (
                            <div>
                                <span className="text-sm text-gray-500">
                                    Posted on{' '}
                                    {new Date(
                                        post.createdAt,
                                    ).toLocaleDateString()}
                                </span>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-3 pt-4">
                            <button
                                onClick={handleMessage}
                                className={`
                                    flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium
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
                                            M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863
                                            9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574
                                            3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z
                                        `}
                                    />
                                </svg>
                                Message Seller
                            </button>
                            <button
                                onClick={handleLike}
                                className={`
                                    px-6 py-3 border border-gray-300 rounded-lg text-gray-700
                                    hover:bg-gray-50 transition-colors flex items-center justify-center
                                    ${isLiked ? 'text-red-500' : ''}
                                `}
                            >
                                <svg
                                    className="w-5 h-5"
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
                                className={`
                                px-6 py-3 border border-gray-300 rounded-lg text-gray-700
                                hover:bg-gray-50 transition-colors flex items-center justify-center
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
                                        d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Image Section */}
                    {images.length !== 0 && (
                        <div className="space-y-4">
                            <div className="relative">
                                <img
                                    src={images[currentImageIndex]}
                                    alt={post.title}
                                    className="w-full h-80 object-cover rounded-lg"
                                />

                                {images.length > 1 && (
                                    <>
                                        {/* Navigation arrows */}
                                        <button
                                            onClick={prevImage}
                                            className={`
                                                absolute left-3 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/50 rounded-full
                                                flex items-center justify-center text-white hover:bg-black/70 transition-colors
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
                                                    d="M15 19l-7-7 7-7"
                                                />
                                            </svg>
                                        </button>
                                        <button
                                            onClick={nextImage}
                                            className={`
                                                absolute right-3 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/50 rounded-full
                                                flex items-center justify-center text-white hover:bg-black/70 transition-colors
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
                                                    d="M9 5l7 7-7 7"
                                                />
                                            </svg>
                                        </button>

                                        {/* Image indicators */}
                                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                                            {images.map((_, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() =>
                                                        setCurrentImageIndex(
                                                            index,
                                                        )
                                                    }
                                                    className={`w-3 h-3 rounded-full transition-colors ${
                                                        index ===
                                                        currentImageIndex
                                                            ? 'bg-white'
                                                            : 'bg-white/50'
                                                    }`}
                                                />
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Thumbnail images */}
                            {images.length > 1 && (
                                <div className="flex gap-2 overflow-x-auto">
                                    {images.map((image, index) => (
                                        <button
                                            key={index}
                                            onClick={() =>
                                                setCurrentImageIndex(index)
                                            }
                                            className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                                                index === currentImageIndex
                                                    ? 'border-blue-500'
                                                    : 'border-gray-200'
                                            }`}
                                        >
                                            <img
                                                src={image}
                                                alt={`${post.title} ${index + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Comments Section - Below the grid */}
                <div className="px-6 pb-6">
                    <div className="pt-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                            Comments
                        </h3>

                        {/* Comment Input */}
                        <div className="mb-6 p-3 bg-gray-50 rounded-lg">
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
                                            if (
                                                e.key === 'Enter' &&
                                                !e.shiftKey
                                            ) {
                                                e.preventDefault();
                                                handleSubmitComment();
                                            }
                                        }}
                                        placeholder="Write a comment..."
                                        className={`
                                            w-full bg-white border border-gray-200 rounded-full px-3 py-2 text-sm
                                            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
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

                        {/* Comments List */}
                        <div className="space-y-4 max-h-96 overflow-y-auto">
                            {commentsLoading ? (
                                <div className="text-center text-gray-500 py-4">
                                    Loading comments...
                                </div>
                            ) : comments.length > 0 ? (
                                comments.map((comment) => (
                                    <div
                                        key={comment._id}
                                        className="flex gap-3 p-3 bg-gray-50 rounded-lg"
                                    >
                                        <img
                                            className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                                            src={defaultUser}
                                            alt=""
                                        />
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="font-semibold text-gray-900 text-sm">
                                                    {comment.userId.username}
                                                </span>
                                                <span className="text-xs text-gray-500">
                                                    {comment.createdAt
                                                        ? formatTimeAgo(
                                                              comment.createdAt,
                                                          )
                                                        : 'just now'}
                                                </span>
                                            </div>
                                            <p className="text-gray-700 text-sm break-words">
                                                {comment.content}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center text-gray-500 py-8">
                                    <svg
                                        className="w-12 h-12 mx-auto mb-2 text-gray-400"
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
                                                8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512
                                                15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z
                                            `}
                                        />
                                    </svg>
                                    <p>
                                        No comments yet. Be the first to
                                        comment!
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
