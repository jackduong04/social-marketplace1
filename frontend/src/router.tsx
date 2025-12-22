// Node modules
import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';

// Custom components
import './globals.css';
import MainLayout from './ProtectedMainLayout';
import { ProtectRoute } from './components/ProtectRoute';
import { AuthProvider } from './contexts/AuthContext';

// Pages
import { AuthPage } from './pages/AuthPage';
import { CreatePage } from './pages/CreatePage';
import { HomePage } from './pages/HomePage';
import { NearMe } from './pages/NearMe';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';

const RouteError = () => <div>Something went wrong.</div>;

const RootShell = () => (
    <AuthProvider>
        <Outlet />
    </AuthProvider>
);

export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootShell />,
        children: [
            // Public
            {
                path: 'auth',
                element: <AuthPage />,
                errorElement: <RouteError />,
            },
            // Protected
            {
                element: (
                    <ProtectRoute>
                        <MainLayout />
                    </ProtectRoute>
                ),
                errorElement: <RouteError />,
                children: [
                    { index: true, element: <Navigate to="/home" replace /> },
                    { path: 'home', element: <HomePage /> },
                    { path: 'create', element: <CreatePage /> },
                    { path: 'near-me', element: <NearMe /> },
                    { path: 'profile', element: <ProfilePage /> },
                    { path: 'settings', element: <SettingsPage /> },
                ],
            },
        ],
    },
]);
