// Node modules
import { useState } from 'react';

// Custom components
import { TopHeader } from '../components/TopHeader';
import { useAuth } from '../contexts/AuthContext';

interface NotificationSettings {
    emailNotifications: boolean;
    pushNotifications: boolean;
    messageNotifications: boolean;
    marketingEmails: boolean;
}

interface PrivacySettings {
    profileVisibility: 'public' | 'private' | 'friends';
    showEmail: boolean;
    showPhone: boolean;
    showLocation: boolean;
}

export const SettingsPage = () => {
    const { currentUserData } = useAuth();
    const [activeTab, setActiveTab] = useState('Account');

    // Account settings state
    const [accountData, setAccountData] = useState({
        firstName: currentUserData?.username || 'John',
        lastName: 'Doe',
        email: currentUserData?.email || 'john.doe@email.com',
        phone: '+1 (555) 123-4567',
        location: 'New York, NY',
        bio: 'Passionate seller with a love for vintage items and handmade crafts.',
        website: 'www.johndoe.com',
    });

    // Notification settings state
    const [notifications, setNotifications] = useState<NotificationSettings>({
        emailNotifications: true,
        pushNotifications: true,
        messageNotifications: true,
        marketingEmails: false,
    });

    // Privacy settings state
    const [privacy, setPrivacy] = useState<PrivacySettings>({
        profileVisibility: 'public',
        showEmail: false,
        showPhone: false,
        showLocation: true,
    });

    // Security settings state
    const [passwords, setPasswords] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    const tabs = ['Account', 'Notifications', 'Privacy', 'Security'];

    const handleAccountChange = (field: string, value: string) => {
        setAccountData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleNotificationChange = (field: keyof NotificationSettings) => {
        setNotifications((prev) => ({
            ...prev,
            [field]: !prev[field],
        }));
    };

    const handlePrivacyChange = (field: keyof PrivacySettings, value: any) => {
        setPrivacy((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handlePasswordChange = (field: string, value: string) => {
        setPasswords((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSaveAccount = () => {
        // API call to save account settings
        alert('Account settings saved!');
    };

    const handleSaveNotifications = () => {
        // API call to save notification settings
        alert('Notification settings saved!');
    };

    const handleSavePrivacy = () => {
        // API call to save privacy settings
        alert('Privacy settings saved!');
    };

    const handleChangePassword = () => {
        if (passwords.newPassword !== passwords.confirmPassword) {
            alert('New passwords do not match!');
            return;
        }
        // API call to change password
        alert('Password changed successfully!');
        setPasswords({
            currentPassword: '',
            newPassword: '',
            confirmPassword: '',
        });
    };

    const renderAccountTab = () => (
        <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4">
                    Profile Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            First Name
                        </label>
                        <input
                            type="text"
                            value={accountData.firstName}
                            onChange={(e) =>
                                handleAccountChange('firstName', e.target.value)
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Last Name
                        </label>
                        <input
                            type="text"
                            value={accountData.lastName}
                            onChange={(e) =>
                                handleAccountChange('lastName', e.target.value)
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            value={accountData.email}
                            onChange={(e) =>
                                handleAccountChange('email', e.target.value)
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Phone
                        </label>
                        <input
                            type="tel"
                            value={accountData.phone}
                            onChange={(e) =>
                                handleAccountChange('phone', e.target.value)
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Location
                        </label>
                        <input
                            type="text"
                            value={accountData.location}
                            onChange={(e) =>
                                handleAccountChange('location', e.target.value)
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Website
                        </label>
                        <input
                            type="url"
                            value={accountData.website}
                            onChange={(e) =>
                                handleAccountChange('website', e.target.value)
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Bio
                        </label>
                        <textarea
                            value={accountData.bio}
                            onChange={(e) =>
                                handleAccountChange('bio', e.target.value)
                            }
                            rows={4}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Tell us about yourself..."
                        />
                    </div>
                </div>
                <div className="mt-6">
                    <button
                        onClick={handleSaveAccount}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );

    const renderNotificationsTab = () => (
        <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4">
                    Notification Preferences
                </h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between py-3 border-b border-gray-100">
                        <div>
                            <h4 className="font-medium text-gray-900">
                                Email Notifications
                            </h4>
                            <p className="text-sm text-gray-500">
                                Receive notifications via email
                            </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={notifications.emailNotifications}
                                onChange={() =>
                                    handleNotificationChange(
                                        'emailNotifications',
                                    )
                                }
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-gray-100">
                        <div>
                            <h4 className="font-medium text-gray-900">
                                Push Notifications
                            </h4>
                            <p className="text-sm text-gray-500">
                                Receive push notifications on your device
                            </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={notifications.pushNotifications}
                                onChange={() =>
                                    handleNotificationChange(
                                        'pushNotifications',
                                    )
                                }
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-gray-100">
                        <div>
                            <h4 className="font-medium text-gray-900">
                                Message Notifications
                            </h4>
                            <p className="text-sm text-gray-500">
                                Get notified when you receive new messages
                            </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={notifications.messageNotifications}
                                onChange={() =>
                                    handleNotificationChange(
                                        'messageNotifications',
                                    )
                                }
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>
                    <div className="flex items-center justify-between py-3">
                        <div>
                            <h4 className="font-medium text-gray-900">
                                Marketing Emails
                            </h4>
                            <p className="text-sm text-gray-500">
                                Receive promotional emails and updates
                            </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={notifications.marketingEmails}
                                onChange={() =>
                                    handleNotificationChange('marketingEmails')
                                }
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>
                </div>
                <div className="mt-6">
                    <button
                        onClick={handleSaveNotifications}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                    >
                        Save Preferences
                    </button>
                </div>
            </div>
        </div>
    );

    const renderPrivacyTab = () => (
        <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4">Privacy Settings</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Profile Visibility
                        </label>
                        <select
                            value={privacy.profileVisibility}
                            onChange={(e) =>
                                handlePrivacyChange(
                                    'profileVisibility',
                                    e.target.value,
                                )
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="public">
                                Public - Anyone can see your profile
                            </option>
                            <option value="private">
                                Private - Only you can see your profile
                            </option>
                            <option value="friends">
                                Friends - Only your friends can see your profile
                            </option>
                        </select>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-gray-100">
                        <div>
                            <h4 className="font-medium text-gray-900">
                                Show Email Address
                            </h4>
                            <p className="text-sm text-gray-500">
                                Display your email on your public profile
                            </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={privacy.showEmail}
                                onChange={() =>
                                    handlePrivacyChange(
                                        'showEmail',
                                        !privacy.showEmail,
                                    )
                                }
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-gray-100">
                        <div>
                            <h4 className="font-medium text-gray-900">
                                Show Phone Number
                            </h4>
                            <p className="text-sm text-gray-500">
                                Display your phone number on your public profile
                            </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={privacy.showPhone}
                                onChange={() =>
                                    handlePrivacyChange(
                                        'showPhone',
                                        !privacy.showPhone,
                                    )
                                }
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>
                    <div className="flex items-center justify-between py-3">
                        <div>
                            <h4 className="font-medium text-gray-900">
                                Show Location
                            </h4>
                            <p className="text-sm text-gray-500">
                                Display your location on your public profile
                            </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={privacy.showLocation}
                                onChange={() =>
                                    handlePrivacyChange(
                                        'showLocation',
                                        !privacy.showLocation,
                                    )
                                }
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>
                </div>
                <div className="mt-6">
                    <button
                        onClick={handleSavePrivacy}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                    >
                        Save Privacy Settings
                    </button>
                </div>
            </div>
        </div>
    );

    const renderSecurityTab = () => (
        <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4">Change Password</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Current Password
                        </label>
                        <input
                            type="password"
                            value={passwords.currentPassword}
                            onChange={(e) =>
                                handlePasswordChange(
                                    'currentPassword',
                                    e.target.value,
                                )
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            New Password
                        </label>
                        <input
                            type="password"
                            value={passwords.newPassword}
                            onChange={(e) =>
                                handlePasswordChange(
                                    'newPassword',
                                    e.target.value,
                                )
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Confirm New Password
                        </label>
                        <input
                            type="password"
                            value={passwords.confirmPassword}
                            onChange={(e) =>
                                handlePasswordChange(
                                    'confirmPassword',
                                    e.target.value,
                                )
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>
                <div className="mt-6">
                    <button
                        onClick={handleChangePassword}
                        className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                    >
                        Change Password
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4 text-red-600">
                    Danger Zone
                </h3>
                <div className="space-y-4">
                    <div className="border border-red-200 rounded-lg p-4 bg-red-50">
                        <h4 className="font-medium text-red-800 mb-2">
                            Delete Account
                        </h4>
                        <p className="text-sm text-red-600 mb-4">
                            Once you delete your account, there is no going
                            back. Please be certain.
                        </p>
                        <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                            Delete Account
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderTabContent = () => {
        switch (activeTab) {
            case 'Account':
                return renderAccountTab();
            case 'Notifications':
                return renderNotificationsTab();
            case 'Privacy':
                return renderPrivacyTab();
            case 'Security':
                return renderSecurityTab();
            default:
                return renderAccountTab();
        }
    };

    return (
        <div className="min-h-screen pt-20 bg-gray-50">
            {/* Floating Greetings component */}
            <TopHeader user={currentUserData?.username || 'Guest'} />

            <div className="max-w-6xl mx-auto p-6">
                {/* Page Header */}
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-8 text-white mb-6">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                            <span className="text-2xl">⚙️</span>
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold mb-2">
                                Settings
                            </h1>
                            <p className="text-blue-100">
                                Manage your account preferences and settings
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Settings Navigation */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-md p-4 sticky top-24">
                            <nav className="space-y-2">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${
                                            activeTab === tab
                                                ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-500'
                                                : 'text-gray-600 hover:bg-gray-100'
                                        }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>

                    {/* Settings Content */}
                    <div className="lg:col-span-3">{renderTabContent()}</div>
                </div>
            </div>
        </div>
    );
};
