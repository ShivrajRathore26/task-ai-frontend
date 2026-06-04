import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MdArrowBack, MdSave } from "react-icons/md";
import DashboardLayout from "../layouts/DashboardLayout";
import PageHeader from "../components/layout/PageHeader";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { dummyTasks, dummyTeamMembers } from "../utils/dummyData";

const CreateTask = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const [taskData, setTaskData] = useState({
    title: "",
    description: "",
    priority: "medium",
    status: "todo",
    dueDate: "",
    assignee: "",
    category: "",
    estimatedHours: "",
    tags: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTaskData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    console.log("Saving task:", taskData);
    navigate("/tasks");
  };

  return (
    <DashboardLayout>
      <PageHeader
        title={isEditing ? "Edit Task" : "Create New Task"}
        description={isEditing ? "Update task details" : "Create a new task for your team"}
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
        {/* Form */}
        <div className="col-span-2 space-y-6">
          {/* Title */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <Input
              label="Task Title"
              placeholder="Enter task title"
              value={taskData.title}
              onChange={handleChange}
              name="title"
              required
            />
          </div>

          {/* Description */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Task Description
            </label>
            <textarea
              name="description"
              value={taskData.description}
              onChange={handleChange}
              placeholder="Enter detailed task description"
              rows="6"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Priority, Status, Due Date */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority
              </label>
              <select
                name="priority"
                value={taskData.priority}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                name="status"
                value={taskData.status}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="todo">To Do</option>
                <option value="inProgress">In Progress</option>
                <option value="blocked">Blocked</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Due Date
              </label>
              <input
                type="date"
                name="dueDate"
                value={taskData.dueDate}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Assignee, Category, Hours */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assign To
              </label>
              <select
                name="assignee"
                value={taskData.assignee}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select team member</option>
                {dummyTeamMembers.map((member) => (
                  <option key={member.id} value={member.name}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                name="category"
                value={taskData.category}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select category</option>
                <option value="Design">Design</option>
                <option value="Development">Development</option>
                <option value="Testing">Testing</option>
                <option value="Documentation">Documentation</option>
                <option value="Bug Fix">Bug Fix</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Est. Hours
              </label>
              <input
                type="number"
                name="estimatedHours"
                value={taskData.estimatedHours}
                onChange={handleChange}
                placeholder="0"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Tags */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tags (comma-separated)
            </label>
            <input
              type="text"
              name="tags"
              value={taskData.tags}
              onChange={handleChange}
              placeholder="e.g., bug, urgent, design"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 justify-end">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate("/tasks")}
            >
              Cancel
            </Button>
            <Button
              size="lg"
              onClick={handleSave}
              className="flex items-center gap-2"
            >
              <MdSave size={18} />
              {isEditing ? "Update Task" : "Create Task"}
            </Button>
          </div>
        </div>

        {/* Info Panel */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 h-fit sticky top-24">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Task Info</h3>
          <div className="space-y-4 text-sm text-gray-600">
            <p>
              <span className="font-medium">• High Priority:</span> Tasks marked high will appear at the top
            </p>
            <p>
              <span className="font-medium">• Status:</span> Track task progress from creation to completion
            </p>
            <p>
              <span className="font-medium">• Due Date:</span> Set deadlines to keep team on track
            </p>
            <p>
              <span className="font-medium">• Assignee:</span> Assign to team members for accountability
            </p>
            <p>
              <span className="font-medium">• Estimated Hours:</span> Help with project planning and resource allocation
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CreateTask;
