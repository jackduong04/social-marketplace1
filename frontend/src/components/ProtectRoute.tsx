// Node modules
import { Navigate } from 'react-router-dom';

// Custom components
import { useAuth } from '../contexts/AuthContext';

export const ProtectRoute = ({ children }: { children: React.ReactNode }) => {
    const { accessToken, authLoading } = useAuth();

    if (authLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                <div className="text-center">
                    {/* Spinning loader */}
                    <div className="relative">
                        <div className="w-16 h-16 border-4 border-white/20 rounded-full animate-spin border-t-white mb-6 mx-auto"></div>
                        <div
                            className={`
                                absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-16
                                border-4 border-transparent rounded-full border-t-white/60 animate-pulse
                            `}
                        ></div>
                    </div>

                    {/* Loading text */}
                    <div className="text-white">
                        <h2 className="text-2xl font-bold mb-2">Loading...</h2>
                        <p className="text-white/80 text-sm">
                            Please wait while we prepare your experience
                        </p>
                    </div>

                    {/* Pulsing dots */}
                    <div className="flex justify-center space-x-2 mt-6">
                        <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce"></div>
                        <div
                            className="w-2 h-2 bg-white/60 rounded-full animate-bounce"
                            style={{ animationDelay: '0.1s' }}
                        ></div>
                        <div
                            className="w-2 h-2 bg-white/60 rounded-full animate-bounce"
                            style={{ animationDelay: '0.2s' }}
                        ></div>
                    </div>
                </div>
            </div>
        );
    }

    if (!accessToken) {
        return <Navigate to="/auth" replace />;
    }

    return <>{children}</>;
};
