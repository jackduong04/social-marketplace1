// Node modules
import { useState } from 'react';

// Custom components
import { TopHeader } from '../components/TopHeader';
import { useAuth } from '../contexts/AuthContext';

// Assets
import myImage from '../assets/sample_images/test-image1.jpg';
import defaultUser from '../assets/default-user.png';

interface User {
    id: number;
    name: string;
    avatar: string;
    location: string;
    memberSince: string;
    rating: number;
    reviewCount: number;
    activeListings: number;
    itemsSold: number;
    about: string;
    email: string;
    phone: string;
    website: string;
    instagram: string;
    facebook: string;
}

interface Item {
    id: number;
    title: string;
    price: number;
    image: string;
}

export const ProfilePage = () => {
    const [activeTab, setActiveTab] = useState('Active Listings');
    const { currentUserData } = useAuth();

    // Sample user data
    const user: User = {
        id: 1,
        name: 'Sarah Johnson',
        avatar: defaultUser,
        location: 'New York, NY',
        memberSince: '2022',
        rating: 4.8,
        reviewCount: 127,
        activeListings: 43,
        itemsSold: 156,
        about:
            'Passionate seller with a love for vintage items and handmade crafts. ' +
            "I've been part of this community for years and I pride myself on excellent customer service and quality products.",
        email: 'sarah@email.com',
        phone: '+1 (555) 123-4567',
        website: 'www.sarahcrafts.com',
        instagram: '@sarahscrafts',
        facebook: "Sarah's Handmade",
    };

    // Sample items data
    const items: Item[] = [
        { id: 1, title: 'Vintage Leather Bag', price: 89.99, image: myImage },
        { id: 2, title: 'Handmade Ceramic Mug', price: 24.99, image: myImage },
        { id: 3, title: 'Wooden Photo Frame', price: 35.5, image: myImage },
        { id: 4, title: 'Knitted Scarf', price: 42.0, image: myImage },
    ];

    const tabs = ['Active Listings', 'Reviews', 'Sold Items'];

    return (
        <div className="min-h-screen pt-20 bg-gray-50">
            {/* Floating Greetings component */}
            <TopHeader user={currentUserData?.username || 'Guest'} />

            <div className="max-w-6xl mx-auto p-6">
                {/* Profile Header */}
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl p-8 text-white mb-6">
                    <div className="flex items-center gap-6">
                        <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center overflow-hidden">
                            <img
                                src={user.avatar}
                                alt={user.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="flex-1">
                            <h1 className="text-3xl font-bold mb-2">
                                {user.name}
                            </h1>
                            <div className="flex items-center gap-4 text-sm mb-4">
                                <span className="flex items-center gap-1">
                                    ⭐ {user.rating} ({user.reviewCount}{' '}
                                    reviews)
                                </span>
                                <span>📍 {user.location}</span>
                                <span>👤 Member since {user.memberSince}</span>
                            </div>
                            <div className="flex gap-8">
                                <div className="text-center">
                                    <div className="text-2xl font-bold">
                                        {user.activeListings}
                                    </div>
                                    <div className="text-sm opacity-90">
                                        Active Listings
                                    </div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold">
                                        {user.itemsSold}
                                    </div>
                                    <div className="text-sm opacity-90">
                                        Items Sold
                                    </div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold">
                                        {user.rating}
                                    </div>
                                    <div className="text-sm opacity-90">
                                        Rating
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-medium transition-colors">
                                Message
                            </button>
                            <button className="bg-white/20 hover:bg-white/30 px-6 py-2 rounded-lg font-medium transition-colors">
                                Follow
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Sidebar */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* About Section */}
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="text-lg font-semibold mb-3">
                                About
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                {user.about}
                            </p>
                        </div>

                        {/* Contact Information */}
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="text-lg font-semibold mb-3">
                                Contact Information
                            </h3>
                            <div className="space-y-2 text-sm">
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-500">📧</span>
                                    <span>{user.email}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-500">📞</span>
                                    <span>{user.phone}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-500">🌐</span>
                                    <span className="text-blue-600">
                                        {user.website}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="text-lg font-semibold mb-3">
                                Social Media
                            </h3>
                            <div className="space-y-2 text-sm">
                                <div className="flex items-center gap-2">
                                    <span className="text-pink-500">📷</span>
                                    <span>{user.instagram}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-blue-600">👤</span>
                                    <span>{user.facebook}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        {/* Tabs */}
                        <div className="bg-white rounded-lg shadow-md mb-6">
                            <div className="flex border-b">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`px-6 py-4 font-medium transition-colors ${
                                            activeTab === tab
                                                ? 'text-blue-600 border-b-2 border-blue-600'
                                                : 'text-gray-600 hover:text-gray-800'
                                        }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Show different content based on active tab */}
                        {activeTab === 'Active Listings' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                                    >
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-48 object-cover"
                                        />
                                        <div className="p-4">
                                            <h4 className="font-medium text-gray-800 mb-2">
                                                {item.title}
                                            </h4>
                                            <p className="text-lg font-bold text-green-600">
                                                ${item.price}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'Reviews' && (
                            <div className="bg-white rounded-lg shadow-md p-6 mt-6">
                                <h3 className="text-lg font-semibold mb-4">
                                    Customer Reviews
                                </h3>
                                <div className="space-y-4">
                                    <div className="border-b pb-4">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="font-medium">
                                                John Doe
                                            </span>
                                            <span className="text-yellow-500">
                                                ⭐⭐⭐⭐⭐
                                            </span>
                                        </div>
                                        <p className="text-gray-600 text-sm">
                                            Great seller! Fast shipping and
                                            exactly as described.
                                        </p>
                                    </div>
                                    <div className="border-b pb-4">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="font-medium">
                                                Jane Smith
                                            </span>
                                            <span className="text-yellow-500">
                                                ⭐⭐⭐⭐⭐
                                            </span>
                                        </div>
                                        <p className="text-gray-600 text-sm">
                                            Beautiful handmade items with
                                            excellent quality.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'Sold Items' && (
                            <div className="bg-white rounded-lg shadow-md p-6 mt-6">
                                <h3 className="text-lg font-semibold mb-4">
                                    Recently Sold Items
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {items.slice(0, 2).map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                className="w-16 h-16 object-cover rounded"
                                            />
                                            <div>
                                                <h4 className="font-medium text-gray-800">
                                                    {item.title}
                                                </h4>
                                                <p className="text-sm text-gray-600">
                                                    Sold for ${item.price}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
