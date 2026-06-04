import { useState } from "react";
import { MdToggleOn, MdToggleOff } from "react-icons/md";
import DashboardLayout from "../layouts/DashboardLayout";
import PageHeader from "../components/layout/PageHeader";
import Button from "../components/common/Button";
import Input from "../components/common/Input";

const Settings = () => {
  const [settings, setSettings] = useState({
    fullName: "Sarah Anderson",
    email: "sarah.anderson@taskmanager.com",
    language: "English",
    darkMode: false,
    notifications: true,
    emailNotifications: true,
    pushNotifications: false,
    twoFactorAuth: true,
  });

  const handleToggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    console.log("Settings saved:", settings);
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Settings"
        description="Manage your account preferences and settings"
      >
        <Button size="sm" onClick={handleSave}>
          Save Changes
        </Button>
      </PageHeader>

      <div className="max-w-2xl space-y-6">
        {/* General Settings */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">General Settings</h3>
          <div className="space-y-4">
            <Input
              label="Full Name"
              value={settings.fullName}
              onChange={(e) =>
                setSettings((prev) => ({ ...prev, fullName: e.target.value }))
              }
            />
            <Input
              label="Email Address"
              type="email"
              value={settings.email}
              onChange={(e) =>
                setSettings((prev) => ({ ...prev, email: e.target.value }))
              }
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Language
              </label>
              <select
                value={settings.language}
                onChange={(e) =>
                  setSettings((prev) => ({ ...prev, language: e.target.value }))
                }
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="English">English</option>
                <option value="Spanish">Spanish</option>
                <option value="French">French</option>
                <option value="German">German</option>
              </select>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Preferences</h3>
          <div className="space-y-4">
            {/* Dark Mode */}
            <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Dark Mode</p>
                <p className="text-sm text-gray-600">Use dark theme for the application</p>
              </div>
              <button
                onClick={() => handleToggle("darkMode")}
                className="text-3xl"
              >
                {settings.darkMode ? (
                  <MdToggleOn className="text-blue-600" size={32} />
                ) : (
                  <MdToggleOff className="text-gray-300" size={32} />
                )}
              </button>
            </div>

            {/* Notifications Toggle */}
            <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Notifications</p>
                <p className="text-sm text-gray-600">Receive task and activity notifications</p>
              </div>
              <button
                onClick={() => handleToggle("notifications")}
                className="text-3xl"
              >
                {settings.notifications ? (
                  <MdToggleOn className="text-blue-600" size={32} />
                ) : (
                  <MdToggleOff className="text-gray-300" size={32} />
                )}
              </button>
            </div>

            {/* Email Notifications */}
            <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Email Notifications</p>
                <p className="text-sm text-gray-600">Receive email updates</p>
              </div>
              <button
                onClick={() => handleToggle("emailNotifications")}
                className="text-3xl"
              >
                {settings.emailNotifications ? (
                  <MdToggleOn className="text-blue-600" size={32} />
                ) : (
                  <MdToggleOff className="text-gray-300" size={32} />
                )}
              </button>
            </div>

            {/* Push Notifications */}
            <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Push Notifications</p>
                <p className="text-sm text-gray-600">Receive push alerts on your device</p>
              </div>
              <button
                onClick={() => handleToggle("pushNotifications")}
                className="text-3xl"
              >
                {settings.pushNotifications ? (
                  <MdToggleOn className="text-blue-600" size={32} />
                ) : (
                  <MdToggleOff className="text-gray-300" size={32} />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Security</h3>
          <div className="space-y-4">
            {/* Change Password */}
            <div className="pb-4 border-b border-gray-200">
              <p className="font-medium text-gray-900 mb-3">Change Password</p>
              <div className="space-y-3">
                <Input label="Current Password" type="password" />
                <Input label="New Password" type="password" />
                <Input label="Confirm Password" type="password" />
                <Button size="sm">Update Password</Button>
              </div>
            </div>

            {/* Two Factor Authentication */}
            <div className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                  <p className="text-sm text-gray-600">Add an extra layer of security</p>
                </div>
                <button
                  onClick={() => handleToggle("twoFactorAuth")}
                  className="text-3xl"
                >
                  {settings.twoFactorAuth ? (
                    <MdToggleOn className="text-blue-600" size={32} />
                  ) : (
                    <MdToggleOff className="text-gray-300" size={32} />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
