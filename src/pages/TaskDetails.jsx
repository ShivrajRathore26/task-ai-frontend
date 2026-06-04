import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  MdArrowBack,
  MdEdit,
  MdDelete,
  MdComment,
  MdAttachFile,
  MdClose,
  MdSend,
} from "react-icons/md";
import DashboardLayout from "../layouts/DashboardLayout";
import PageHeader from "../components/layout/PageHeader";
import Button from "../components/common/Button";
import { dummyTasks, dummyTeamMembers } from "../utils/dummyData";

const TaskDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [comment, setComment] = useState("");

  // Mock task details
  const task = dummyTasks[0] || {
    id: 1,
    title: "Task Title",
    description: "Task description",
    priority: "high",
    status: "inProgress",
    assignee: "John Smith",
    dueDate: "2024-12-15",
  };

  const handleAddComment = () => {
    if (comment.trim()) {
      console.log("Comment added:", comment);
      setComment("");
    }
  };

  const priorityColors = {
    high: "bg-red-100 text-red-800",
    medium: "bg-yellow-100 text-yellow-800",
    low: "bg-green-100 text-green-800",
  };

  const statusColors = {
    todo: "bg-gray-100 text-gray-800",
    inProgress: "bg-blue-100 text-blue-800",
    completed: "bg-green-100 text-green-800",
    blocked: "bg-red-100 text-red-800",
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Task Details"
        description={task.title}
      >
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate("/tasks")}
          className="flex items-center gap-2"
        >
          <MdArrowBack size={18} />
          Back
        </Button>
      </PageHeader>

      <div className="grid grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="col-span-2 space-y-6">
          {/* Task Info Card */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{task.title}</h2>
                <p className="text-gray-600 mt-2">{task.description}</p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  className="flex items-center gap-2"
                  onClick={() => navigate(`/create-task/${task.id}`)}
                >
                  <MdEdit size={16} />
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <MdDelete size={16} />
                  Delete
                </Button>
              </div>
            </div>

            {/* Status Badges */}
            <div className="flex gap-2 flex-wrap">
              <span
                className={`text-sm font-medium px-3 py-1 rounded-full ${
                  priorityColors[task.priority]
                }`}
              >
                {task.priority} Priority
              </span>
              <span
                className={`text-sm font-medium px-3 py-1 rounded-full ${
                  statusColors[task.status]
                }`}
              >
                {task.status}
              </span>
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Activity Timeline</h3>
            <div className="space-y-4">
              <div className="flex gap-4 pb-4 border-b border-gray-200 last:border-0">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm flex-shrink-0">
                  JS
                </div>
                <div>
                  <p className="font-medium text-gray-900">John Smith created this task</p>
                  <p className="text-sm text-gray-600 mt-1">2 days ago</p>
                </div>
              </div>
              <div className="flex gap-4 pb-4 border-b border-gray-200 last:border-0">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-sm flex-shrink-0">
                  SA
                </div>
                <div>
                  <p className="font-medium text-gray-900">Sarah Anderson marked as in progress</p>
                  <p className="text-sm text-gray-600 mt-1">1 day ago</p>
                </div>
              </div>
            </div>
          </div>

          {/* Comments Section */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MdComment size={20} />
              Comments
            </h3>

            {/* Comment List */}
            <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-sm flex-shrink-0">
                  EW
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Emma Wilson</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Great progress on this task! Keep it up.
                  </p>
                  <p className="text-xs text-gray-500 mt-2">2 hours ago</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold text-sm flex-shrink-0">
                  MJ
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Mike Johnson</p>
                  <p className="text-sm text-gray-600 mt-1">
                    I'll review the implementation tomorrow morning.
                  </p>
                  <p className="text-xs text-gray-500 mt-2">4 hours ago</p>
                </div>
              </div>
            </div>

            {/* Add Comment */}
            <div className="flex gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm flex-shrink-0">
                SA
              </div>
              <div className="flex-1 flex gap-2">
                <input
                  type="text"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Add a comment..."
                  className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Button
                  size="sm"
                  onClick={handleAddComment}
                  className="flex items-center gap-2"
                >
                  <MdSend size={16} />
                </Button>
              </div>
            </div>
          </div>

          {/* Attachments */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MdAttachFile size={20} />
              Attachments
            </h3>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition">
              <MdAttachFile size={32} className="mx-auto text-gray-400 mb-2" />
              <p className="text-gray-600">Drag and drop files here or click to browse</p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Task Info */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase">Information</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-600 mb-1">Assigned To</p>
                <p className="font-medium text-gray-900">{task.assignee}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Due Date</p>
                <p className="font-medium text-gray-900">{task.dueDate}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Priority</p>
                <p className="font-medium text-gray-900 capitalize">{task.priority}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Status</p>
                <p className="font-medium text-gray-900 capitalize">{task.status}</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase">Actions</h3>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start">
                Change Status
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                Change Priority
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                Reassign
              </Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default TaskDetails;
