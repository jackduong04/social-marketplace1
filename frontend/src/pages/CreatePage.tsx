// Node modules
import { useState, useRef } from 'react';

// Custom components
import { TopHeader } from '../components/TopHeader';
import { useAuth } from '../contexts/AuthContext';
import apiAuth from '../api/axiosAuth';

interface PostFormType {
    title: string;
    description: string;
    price: string;
    category: string;
    unit: string;
    location: string;
    banner: string[];
    tags: string[];
}

export const CreatePage = () => {
    const { currentUserData } = useAuth();
    const fileInputRef = useRef<HTMLInputElement>(null);

    // New: post type state
    const [postType, setPostType] = useState<'strict' | 'flexible'>('strict');

    const [formData, setFormData] = useState<PostFormType>({
        title: '',
        description: '',
        price: '',
        category: '',
        unit: '',
        location: '',
        banner: [],
        tags: [],
    });

    const [selectedImages, setSelectedImages] = useState<File[]>([]);
    const [imagePreviews, setImagePreviews] = useState<string[]>([]);
    const [currentTag, setCurrentTag] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const categories = [
        'Electronics',
        'Clothing & Fashion',
        'Home & Garden',
        'Sports & Outdoors',
        'Automotive',
        'Books & Media',
        'Toys & Games',
        'Health & Beauty',
        'Art & Crafts',
        'Musical Instruments',
        'Furniture',
        'Other',
    ];

    const handleInputChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >,
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (files.length + selectedImages.length > 5) {
            alert('You can only upload up to 5 images');
            return;
        }

        setSelectedImages((prev) => [...prev, ...files]);

        // Create preview URLs
        files.forEach((file) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                setImagePreviews((prev) => [
                    ...prev,
                    e.target?.result as string,
                ]);
            };
            reader.readAsDataURL(file);
        });
    };

    const removeImage = (index: number) => {
        setSelectedImages((prev) => prev.filter((_, i) => i !== index));
        setImagePreviews((prev) => prev.filter((_, i) => i !== index));
    };

    const addTag = () => {
        if (
            currentTag.trim() &&
            !formData.tags.includes(currentTag.trim()) &&
            formData.tags.length < 5
        ) {
            setFormData((prev) => ({
                ...prev,
                tags: [...prev.tags, currentTag.trim()],
            }));
            setCurrentTag('');
        }
    };

    const removeTag = (tagToRemove: string) => {
        setFormData((prev) => ({
            ...prev,
            tags: prev.tags.filter((tag) => tag !== tagToRemove),
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const data = new FormData();

            Object.entries(formData).forEach(([key, value]) => {
                if (key !== 'banner') {
                    if (Array.isArray(value)) {
                        value.forEach((v) => data.append(key, v));
                    } else {
                        data.append(key, value);
                    }
                }
            });
            selectedImages.forEach((file) => {
                data.append('banner', file);
            });

            await apiAuth.post('/post/create', data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            // Reset form
            setFormData({
                title: '',
                description: '',
                price: '',
                category: '',
                unit: '',
                location: '',
                banner: [],
                tags: [],
            });
            setSelectedImages([]);
            setImagePreviews([]);
        } catch (error) {
            alert('Error creating post. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-20 bg-gray-50">
            {/* Floating Greetings component */}
            <TopHeader user={currentUserData?.username || 'Guest'} />

            <div className="max-w-4xl mx-auto p-6">
                {/* Header */}
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl p-8 text-white mb-6">
                    <h1 className="text-3xl font-bold mb-2">
                        Create New Listing
                    </h1>
                    <p className="text-white/90">
                        Share your item with the community
                    </p>
                </div>

                {/* Post type toggle */}
                <div className="flex gap-4 mb-6">
                    <button
                        type="button"
                        className={`
                            px-4 py-2 rounded-lg font-medium transition-colors
                            ${postType === 'strict' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}
                        `}
                        onClick={() => setPostType('strict')}
                    >
                        Strict Mode
                    </button>
                    <button
                        type="button"
                        className={`
                            px-4 py-2 rounded-lg font-medium transition-colors
                            ${postType === 'flexible' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}
                        `}
                        onClick={() => setPostType('flexible')}
                    >
                        Flexible Mode
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Main Form */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Basic Information */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h2 className="text-lg font-semibold mb-4 text-gray-800">
                                    Basic Information
                                </h2>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Title*
                                        </label>
                                        <input
                                            type="text"
                                            name="title"
                                            value={formData.title}
                                            onChange={handleInputChange}
                                            required
                                            maxLength={199}
                                            placeholder={
                                                'What are you selling / buying?'
                                            }
                                            className={`
                                                w-full px-4 py-3 border border-gray-300 rounded-lg
                                                focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                            `}
                                        />
                                        <p className="text-xs text-gray-500 mt-1">
                                            {formData.title.length}/199
                                            characters
                                        </p>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Description
                                        </label>
                                        <textarea
                                            name="description"
                                            value={formData.description}
                                            onChange={handleInputChange}
                                            rows={5}
                                            maxLength={999}
                                            placeholder={
                                                'Describe more in detail...'
                                            }
                                            className={`
                                                w-full px-4 py-3 border border-gray-300 rounded-lg
                                                focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none
                                            `}
                                        />
                                        <p className="text-xs text-gray-500 mt-1">
                                            {formData.description.length}/999
                                            characters
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Price
                                                {postType === 'strict'
                                                    ? '*'
                                                    : ''}
                                            </label>
                                            <div className="relative">
                                                <span className="absolute left-3 top-3 text-gray-500">
                                                    $
                                                </span>
                                                <input
                                                    type="number"
                                                    name="price"
                                                    value={formData.price}
                                                    onChange={handleInputChange}
                                                    required={
                                                        postType === 'strict'
                                                    }
                                                    min="0"
                                                    step="0.01"
                                                    placeholder="0.00"
                                                    className={`
                                                        w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg
                                                        focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                                    `}
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Category
                                                {postType === 'strict'
                                                    ? '*'
                                                    : ''}
                                            </label>
                                            <select
                                                name="category"
                                                value={formData.category}
                                                onChange={handleInputChange}
                                                required={postType === 'strict'}
                                                className={`
                                                    w-full px-4 py-3 border border-gray-300 rounded-lg
                                                    focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                                `}
                                            >
                                                <option value="">
                                                    Select a category
                                                </option>
                                                {categories.map((category) => (
                                                    <option
                                                        key={category}
                                                        value={category}
                                                    >
                                                        {category}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Unit
                                                {postType === 'strict'
                                                    ? '*'
                                                    : ''}
                                            </label>
                                            <input
                                                type="text"
                                                name="unit"
                                                value={formData.unit}
                                                onChange={handleInputChange}
                                                required={postType === 'strict'}
                                                placeholder="Price per unit"
                                                className={`
                                                    w-full px-4 py-3 border border-gray-300 rounded-lg
                                                    focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                                `}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Location
                                                {postType === 'strict'
                                                    ? '*'
                                                    : ''}
                                            </label>
                                            <input
                                                type="text"
                                                name="location"
                                                value={formData.location}
                                                onChange={handleInputChange}
                                                required={postType === 'strict'}
                                                placeholder="City, State"
                                                className={`
                                                    w-full px-4 py-3 border border-gray-300 rounded-lg
                                                    focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                                `}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Images Section */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h2 className="text-lg font-semibold mb-4 text-gray-800">
                                    Photos{postType === 'strict' ? '*' : ''}
                                </h2>
                                <div className="space-y-4">
                                    <div
                                        onClick={() =>
                                            fileInputRef.current?.click()
                                        }
                                        className={`
                                            border-2 border-dashed border-gray-300 rounded-lg p-8 text-center
                                            cursor-pointer hover:border-blue-400 transition-colors
                                        `}
                                    >
                                        <svg
                                            className="mx-auto h-12 w-12 text-gray-400 mb-4"
                                            stroke="currentColor"
                                            fill="none"
                                            viewBox="0 0 48 48"
                                        >
                                            <path
                                                d={`
                                                    M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4
                                                    0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4
                                                    4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02
                                                `}
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                        <p className="text-gray-600">
                                            Click to upload photos
                                        </p>
                                        <p className="text-sm text-gray-500 mt-2">
                                            Up to 5 images (JPG, PNG)
                                        </p>
                                    </div>

                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        onChange={handleImageSelect}
                                        className="hidden"
                                        required={postType === 'strict'}
                                    />

                                    {imagePreviews.length > 0 && (
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                            {imagePreviews.map(
                                                (preview, index) => (
                                                    <div
                                                        key={index}
                                                        className="relative group"
                                                    >
                                                        <img
                                                            src={preview}
                                                            alt={`Preview ${index + 1}`}
                                                            className="w-full h-32 object-cover rounded-lg border border-gray-200"
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                removeImage(
                                                                    index,
                                                                )
                                                            }
                                                            className={`
                                                                absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6
                                                                flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity
                                                            `}
                                                        >
                                                            ✕
                                                        </button>
                                                    </div>
                                                ),
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-1 space-y-6">
                            {/* Tags Section */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h3 className="text-lg font-semibold mb-4 text-gray-800">
                                    Tags
                                </h3>

                                <div className="space-y-3">
                                    <div className="flex items-center space-x-3 justify-end">
                                        <input
                                            type="text"
                                            value={currentTag}
                                            onChange={(e) =>
                                                setCurrentTag(e.target.value)
                                            }
                                            onKeyDown={(e) =>
                                                e.key === 'Enter' &&
                                                (e.preventDefault(), addTag())
                                            }
                                            maxLength={20}
                                            placeholder="Add a tag"
                                            className={`
                                                flex-1 px-3 py-2 border border-gray-300 rounded-lg
                                                focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full
                                            `}
                                        />
                                        <button
                                            type="button"
                                            onClick={addTag}
                                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                                        >
                                            Add
                                        </button>
                                    </div>

                                    {formData.tags.length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                            {formData.tags.map((tag, index) => (
                                                <span
                                                    key={index}
                                                    className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                                                >
                                                    {tag}
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            removeTag(tag)
                                                        }
                                                        className="text-blue-600 hover:text-blue-800"
                                                    >
                                                        ×
                                                    </button>
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    <p className="text-xs text-gray-500">
                                        Add up to 5 tags to help people find
                                        your item
                                    </p>
                                </div>
                            </div>

                            {/* Preview Section */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h3 className="text-lg font-semibold mb-4 text-gray-800">
                                    Preview
                                </h3>

                                <div className="border border-gray-200 rounded-lg overflow-hidden">
                                    {imagePreviews.length > 0 ? (
                                        <img
                                            src={imagePreviews[0]}
                                            alt="Preview"
                                            className="w-full h-32 object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-32 bg-gray-100 flex items-center justify-center">
                                            <span className="text-gray-400">
                                                No image
                                            </span>
                                        </div>
                                    )}

                                    <div className="p-3">
                                        <h4 className="font-medium text-gray-800 truncate">
                                            {formData.title || 'Item title'}
                                        </h4>
                                        <p className="text-green-600 font-bold">
                                            ${formData.price || '0.00'}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            {formData.location || 'Location'}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={
                                    isLoading ||
                                    !formData.title ||
                                    (postType === 'strict' &&
                                        (!formData.price ||
                                            !formData.category ||
                                            !formData.location ||
                                            selectedImages.length === 0))
                                }
                                className={`
                                    w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white
                                    py-3 px-6 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600
                                    transition-all disabled:opacity-50 disabled:cursor-not-allowed
                                `}
                            >
                                {isLoading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg
                                            className="animate-spin h-5 w-5"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                                fill="none"
                                            />
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                            />
                                        </svg>
                                        Creating Post...
                                    </span>
                                ) : (
                                    'Create'
                                )}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};
