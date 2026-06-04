import { useState } from "react";
import { MdEdit, MdLock, MdUpload } from "react-icons/md";
import DashboardLayout from "../layouts/DashboardLayout";
import PageHeader from "../components/layout/PageHeader";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { userProfile } from "../utils/dummyData";

const Profile = () => {
  const [profile, setProfile] = useState(userProfile);
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    console.log("Profile saved:", profile);
    setIsEditing(false);
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Profile"
        description="Manage your account and personal information"
      >
        {!isEditing && (
          <Button
            size="sm"
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2"
          >
            <MdEdit size={18} />
            Edit Profile
          </Button>
        )}
      </PageHeader>

      <div className="grid grid-cols-3 gap-8">
        {/* Main Profile Content */}
        <div className="col-span-2 space-y-6">
          {/* Profile Picture */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Profile Picture</h3>
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-3xl">
                {profile.avatar}
              </div>
              <div>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 mb-2"
                >
                  <MdUpload size={16} />
                  Upload Photo
                </Button>
                <p className="text-xs text-gray-600">JPG, PNG, or GIF. Max 5MB</p>
              </div>
            </div>
          </div>

          {/* Basic Information */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Basic Information</h3>
            <div className="space-y-4">
              <Input
                label="Full Name"
                value={profile.name}
                onChange={handleChange}
                name="name"
                disabled={!isEditing}
              />
              <Input
                label="Email Address"
                type="email"
                value={profile.email}
                onChange={handleChange}
                name="email"
                disabled={!isEditing}
              />
              <Input
                label="Phone Number"
                value={profile.phone}
                onChange={handleChange}
                name="phone"
                disabled={!isEditing}
              />
            </div>
          </div>

          {/* Professional Information */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Professional Information</h3>
            <div className="space-y-4">
              <Input
                label="Designation"
                value={profile.designation}
                onChange={handleChange}
                name="designation"
                disabled={!isEditing}
              />
              <Input
                label="Department"
                value={profile.department}
                onChange={handleChange}
                name="department"
                disabled={!isEditing}
              />
            </div>
          </div>

          {/* Bio and Location */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Additional Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                <textarea
                  name="bio"
                  value={profile.bio}
                  onChange={handleChange}
                  disabled={!isEditing}
                  rows="4"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                />
              </div>
              <Input
                label="Location"
                value={profile.location}
                onChange={handleChange}
                name="location"
                disabled={!isEditing}
              />
            </div>
          </div>

          {/* Action Buttons */}
          {isEditing && (
            <div className="flex gap-3">
              <Button
                variant="secondary"
                size="lg"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </Button>
              <Button
                size="lg"
                onClick={handleSave}
              >
                Save Changes
              </Button>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Member Since */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase">Account</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-600">Member Since</p>
                <p className="font-medium text-gray-900">{profile.joinDate}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Account Status</p>
                <p className="font-medium text-green-600">Active</p>
              </div>
            </div>
          </div>

          {/* Security */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase">Security</h3>
            <Button
              variant="outline"
              className="w-full flex items-center justify-center gap-2"
              onClick={() => console.log("Change password")}
            >
              <MdLock size={16} />
              Change Password
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
