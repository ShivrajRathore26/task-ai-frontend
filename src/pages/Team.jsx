import { useState } from "react";
import { MdMail, MdPhone, MdChat, MdAdd } from "react-icons/md";
import DashboardLayout from "../layouts/DashboardLayout";
import PageHeader from "../components/layout/PageHeader";
import Button from "../components/common/Button";
import { dummyTeamMembers } from "../utils/dummyData";

const Team = () => {
  return (
    <DashboardLayout>
      <PageHeader
        title="Team Management"
        description="Manage your team members and assignments"
      >
        <Button
          size="sm"
          className="flex items-center gap-2"
        >
          <MdAdd size={18} />
          Add Member
        </Button>
      </PageHeader>

      {/* Team Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dummyTeamMembers.map((member) => (
          <div
            key={member.id}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow"
          >
            {/* Avatar and Info */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                {member.avatar}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900">{member.name}</h3>
                <p className="text-sm text-gray-600">{member.role}</p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MdMail size={16} className="text-gray-400" />
                <span className="truncate">{member.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MdPhone size={16} className="text-gray-400" />
                <span>+1 (555) 123-{String(member.id).padStart(4, "0")}</span>
              </div>
            </div>

            {/* Tasks Info */}
            <div className="mb-4 pb-4 border-b border-gray-200">
              <p className="text-sm text-gray-600">
                <span className="font-medium text-gray-900">{member.assignedTasks}</span> tasks assigned
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 flex items-center justify-center gap-1"
              >
                <MdAdd size={16} />
                View
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 flex items-center justify-center gap-1"
              >
                <MdChat size={16} />
                Message
              </Button>
              <Button
                size="sm"
                className="flex-1 flex items-center justify-center gap-1"
              >
                <MdAdd size={16} />
                Assign
              </Button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Team;
