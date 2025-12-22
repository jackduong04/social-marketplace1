// Node modules
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Custom components
import { Login } from '../components/Login';
import { Signup } from '../components/Signup';

type AuthMode = 'login' | 'signup';

export const AuthPage = () => {
    const [authMode, setAuthMode] = useState<AuthMode>('login');
    const navigate = useNavigate();

    const handleAuthSuccess = () => {
        // Redirect to home page or dashboard after successful login
        navigate('/home', { replace: true });
    };

    const switchToSignup = () => {
        setAuthMode('signup');
    };

    const switchToLogin = () => {
        setAuthMode('login');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                {/* Logo/Brand Section */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Social Marketplace
                    </h1>
                    <p className="text-gray-600">
                        Connect, buy, and sell in your community
                    </p>
                </div>

                {/* Auth Form Container */}
                <div className="bg-white rounded-lg shadow-xl overflow-hidden">
                    {/* Tab Navigation */}
                    <div className="flex">
                        <button
                            onClick={switchToLogin}
                            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                                authMode === 'login'
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            Sign In
                        </button>
                        <button
                            onClick={switchToSignup}
                            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                                authMode === 'signup'
                                    ? 'bg-green-600 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            Sign Up
                        </button>
                    </div>

                    {/* Form Content */}
                    <div className="p-6">
                        {authMode === 'login' ? (
                            <Login
                                onSuccess={handleAuthSuccess}
                                onSwitchToSignup={switchToSignup}
                            />
                        ) : (
                            <Signup
                                onSuccess={switchToLogin}
                                onSwitchToLogin={switchToLogin}
                            />
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center mt-8 text-sm text-gray-500">
                    <p>&copy; 2025 Social Marketplace. All rights reserved.</p>
                </div>
            </div>
        </div>
    );
};
