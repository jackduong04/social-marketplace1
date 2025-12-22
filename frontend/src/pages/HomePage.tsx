// Node modules
import { useEffect, useState } from 'react';

// Custom components
import { PostCard } from '../components/PostCard';
import { FeaturedItem } from '../components/FeaturedItem';
import { TopHeader } from '../components/TopHeader';
import { useAuth } from '../contexts/AuthContext';
import { getMyProfile } from '../services/profileService';
import { getAllPosts } from '../services/postsService';

// Types
import type { PostData } from '../types/postTypes';

// Assets
import myImage from '../assets/sample_images/test-image1.jpg';
import myImage2 from '../assets/sample_images/test-image2.jpg';
import defaultUser from '../assets/default-user.png';

export const HomePage = () => {
    const { currentUserData, setCurrentUserData } = useAuth();
    const [posts, setPosts] = useState<PostData[]>([]);

    useEffect(() => {
        const getRequiredData = async () => {
            try {
                const myProfile = await getMyProfile();
                setCurrentUserData({
                    _id: myProfile._id,
                    username: myProfile.username,
                    email: myProfile.email,
                    fullName: myProfile.fullName,
                    aboutUser: myProfile.aboutUser,
                    phoneNo: myProfile.phoneNo,
                    websiteUrl: myProfile.websiteUrl,
                });
            } catch (error) {
                console.log('getMyProfile error');
            }

            try {
                const allPosts = await getAllPosts();
                setPosts(allPosts);
            } catch (error) {
                console.log('getAllPosts error');
            }
        };
        getRequiredData();
    }, []);

    const stories = [
        { id: 1, story_img: myImage },
        { id: 2, story_img: myImage2 },
        { id: 3, story_img: myImage },
        { id: 4, story_img: myImage2 },
        { id: 5, story_img: myImage },
        { id: 6, story_img: myImage2 },
        { id: 7, story_img: myImage },
    ];

    return (
        <div className="min-h-screen">
            {/* Floating Greetings component */}
            <TopHeader user={currentUserData?.username || 'Guest'} />

            {/* Main content with top padding to account for fixed header */}
            <div className="pt-20 bg-gray-50 min-h-screen">
                {/* Featured section */}
                <div className="px-10 py-6 bg-white">
                    <h2 className="text-lg font-semibold mb-4 text-gray-800">
                        Featured:
                    </h2>
                    <div className="flex gap-4 overflow-x-auto">
                        {stories.map((story) => (
                            <FeaturedItem
                                story={story}
                                user={defaultUser}
                                key={story.id}
                            />
                        ))}
                    </div>
                </div>

                {/* Posts section */}
                <div className="p-8">
                    {posts.map((post, index) => (
                        <PostCard post={post} key={index} />
                    ))}
                </div>
            </div>
        </div>
    );
};
