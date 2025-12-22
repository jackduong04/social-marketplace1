// Node modules
import { Link, useNavigate } from 'react-router-dom';

// Custom components
import { useAuth } from '../contexts/AuthContext';
import { logout } from '../services/logout';

export const SideBar = () => {
    const { setAccessToken } = useAuth();
    const navigate = useNavigate();

    // Log out
    const handleLogout = async () => {
        const res = await logout();

        if (res?.success) {
            setAccessToken(null);
            navigate('/'); // Back to AuthPage
        }
    };

    // Search
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Searched');
    };

    return (
        <nav className="border-r border-gray-200 w-[320px] min-h-screen fixed left-0 top-0 flex flex-col bg-white shadow-sm z-30">
            {/* Logo/Brand */}
            <div className="px-6 py-8 border-b border-gray-100">
                <h1
                    className={`
                        text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r
                        from-purple-600 via-pink-600 to-blue-600 tracking-tight leading-tight
                    `}
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                    Social Market
                    <br />
                    <span className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        Place
                    </span>
                </h1>
            </div>

            {/* Search bar */}
            <div className="p-5">
                <form onSubmit={handleSearch} className="w-full">
                    <div className="flex gap-3 items-center">
                        <input
                            type="text"
                            placeholder="What are you looking for?"
                            className={`
                                border border-gray-300 rounded-xl p-3 text-sm flex-1 bg-gray-50
                                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                            `}
                        />
                        <button
                            type="submit"
                            className="text-gray-400 hover:text-gray-600 cursor-pointer"
                        >
                            Search
                        </button>
                    </div>
                </form>
            </div>

            {/* Nav links */}
            <div className="flex flex-col px-4 grow">
                <Link
                    to="/home"
                    className="flex items-center p-3 rounded-lg hover:bg-gray-100 text-gray-700 hover:text-blue-600 transition-colors"
                >
                    <span className="font-medium">Home</span>
                </Link>
                <Link
                    to="/create"
                    className="flex items-center p-3 rounded-lg hover:bg-gray-100 text-gray-700 hover:text-blue-600 transition-colors"
                >
                    <span className="font-medium">Create</span>
                </Link>
                <Link
                    to="/near-me"
                    className="flex items-center p-3 rounded-lg hover:bg-gray-100 text-gray-700 hover:text-blue-600 transition-colors"
                >
                    <span className="font-medium">Near Me</span>
                </Link>
            </div>

            <div className="flex flex-col p-4 border-t border-gray-100">
                <Link
                    to="/profile"
                    className="flex items-center p-3 rounded-lg hover:bg-gray-100 text-gray-700 hover:text-blue-600 transition-colors"
                >
                    <span className="font-medium">Profile</span>
                </Link>
                <Link
                    to="/settings"
                    className="flex items-center p-3 rounded-lg hover:bg-gray-100 text-gray-700 hover:text-blue-600 transition-colors"
                >
                    <span className="font-medium">Settings</span>
                </Link>
                <button
                    className="flex items-center p-3 rounded-lg hover:bg-red-50 text-red-600 hover:text-red-700 transition-colors mt-2"
                    onClick={handleLogout}
                >
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </nav>
    );
};
