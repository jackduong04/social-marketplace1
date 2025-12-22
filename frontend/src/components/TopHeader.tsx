// Node modules
import { useState } from 'react';

// Assets
import defaultUser from '../assets/default-user.png';

export const TopHeader = ({ user }: { user: string }) => {
    const [isMessagesOpen, setIsMessagesOpen] = useState(false);
    const [messages] = useState([
        {
            id: 1,
            name: 'JackTis',
            message: 'Nice !!!',
            time: '24m',
            avatar: defaultUser,
            unread: true,
        },
        {
            id: 2,
            name: 'Sarah',
            message: 'Where are you?',
            time: '1h',
            avatar: defaultUser,
            unread: false,
        },
        {
            id: 3,
            name: 'Mike',
            message: 'Interested in your item',
            time: '2h',
            avatar: defaultUser,
            unread: true,
        },
    ]);

    const toggleMessages = () => {
        setIsMessagesOpen(!isMessagesOpen);
    };

    return (
        <>
            {/* Fixed floating header */}
            <div className="fixed top-0 left-0 right-0 z-20 bg-white border-b border-gray-200 shadow-sm">
                <div className="flex items-center justify-end px-10 py-4">
                    <div className="flex items-center gap-8">
                        <span className="text-gray-800 font-medium">
                            Hi {user}
                        </span>
                        <div className="relative">
                            <button
                                onClick={toggleMessages}
                                className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors"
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
                                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                                    />
                                </svg>
                                {messages.some((msg) => msg.unread) && (
                                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                                )}
                            </button>
                        </div>
                        <img
                            className="w-12 h-12 rounded-full object-cover"
                            src={defaultUser}
                            alt="User avatar"
                        />
                    </div>
                </div>
            </div>

            {/* Messages Panel */}
            {isMessagesOpen && (
                <div className="fixed top-16 right-8 z-30 w-80 bg-white rounded-lg shadow-xl border border-gray-200 max-h-96 overflow-hidden">
                    <div className="p-4 border-b border-gray-200">
                        <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-gray-800">
                                Messages
                            </h3>
                            <button
                                onClick={toggleMessages}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className="p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                            >
                                <div className="flex items-center gap-3">
                                    <img
                                        className="w-10 h-10 rounded-full object-cover"
                                        src={message.avatar}
                                        alt={message.name}
                                    />
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <span className="font-medium text-gray-800">
                                                {message.name}
                                            </span>
                                            <span className="text-xs text-gray-500">
                                                {message.time}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600 truncate">
                                            {message.message}
                                        </p>
                                    </div>
                                    {message.unread && (
                                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="p-4">
                        <button className="w-full text-center text-blue-600 hover:text-blue-700 text-md font-medium">
                            See all messages
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};
