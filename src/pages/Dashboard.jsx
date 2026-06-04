import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MdCheckCircle,
  MdSchedule,
  MdWarning,
  MdGroup,
  MdAdd,
  MdAutoAwesome,
  MdEmail,
} from "react-icons/md";
import DashboardLayout from "../layouts/DashboardLayout";
import PageHeader from "../components/layout/PageHeader";
import StatCard from "../components/cards/StatCard";
import Button from "../components/common/Button";
import {
  TaskCompletionChart,
  WeeklyProductivityChart,
} from "../components/charts/TaskChart";
import { dummyTasks, dummyRecentActivity } from "../utils/dummyData";

const Dashboard = () => {
  const navigate = useNavigate();
  const [recentTasks] = useState(dummyTasks.slice(0, 5));

  const totalTasks = dummyTasks.length;
  const completedTasks = dummyTasks.filter((t) => t.status === "completed").length;
  const pendingTasks = dummyTasks.filter((t) => t.status === "todo" || t.status === "inProgress").length;
  const overdueTasks = 3;

  return (
    <DashboardLayout>
      {/* Page Header */}
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's your task overview."
      >
        <Button
          size="sm"
          onClick={() => navigate("/create-task")}
          className="flex items-center gap-2"
        >
          <MdAdd size={18} />
          New Task
        </Button>
      </PageHeader>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Tasks"
          value={totalTasks}
          change={12}
          icon={MdCheckCircle}
          color="blue"
        />
        <StatCard
          title="Completed"
          value={completedTasks}
          change={8}
          icon={MdCheckCircle}
          color="green"
        />
        <StatCard
          title="Pending"
          value={pendingTasks}
          change={-5}
          icon={MdSchedule}
          color="orange"
        />
        <StatCard
          title="Overdue"
          value={overdueTasks}
          change={-2}
          icon={MdWarning}
          color="red"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <TaskCompletionChart />
        <WeeklyProductivityChart />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <button
          onClick={() => navigate("/create-task")}
          className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow text-left group"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-blue-200 transition">
            <MdAdd size={24} className="text-blue-600" />
          </div>
          <h3 className="font-semibold text-gray-900">Create Task</h3>
          <p className="text-sm text-gray-600 mt-1">Add a new task to your list</p>
        </button>

        <button
          onClick={() => navigate("/ai-summary")}
          className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow text-left group"
        >
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-purple-200 transition">
            <MdAutoAwesome size={24} className="text-purple-600" />
          </div>
          <h3 className="font-semibold text-gray-900">AI Summary</h3>
          <p className="text-sm text-gray-600 mt-1">Generate AI-powered summaries</p>
        </button>

        <button
          onClick={() => navigate("/team")}
          className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow text-left group"
        >
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-green-200 transition">
            <MdGroup size={24} className="text-green-600" />
          </div>
          <h3 className="font-semibold text-gray-900">Invite Team</h3>
          <p className="text-sm text-gray-600 mt-1">Add team members to collaborate</p>
        </button>
      </div>

      {/* Recent Tasks and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Tasks */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Tasks</h3>
          <div className="space-y-3">
            {recentTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition border border-gray-100"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">{task.title}</p>
                  <p className="text-xs text-gray-600 mt-1">{task.assignee}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      task.priority === "high"
                        ? "bg-red-100 text-red-700"
                        : task.priority === "medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {task.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {dummyRecentActivity.map((activity, index) => (
              <div key={index} className="flex gap-3 pb-3 border-b border-gray-100 last:border-0">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    activity.color === "green"
                      ? "bg-green-100"
                      : activity.color === "blue"
                      ? "bg-blue-100"
                      : "bg-purple-100"
                  }`}
                >
                  <MdCheckCircle
                    size={18}
                    className={
                      activity.color === "green"
                        ? "text-green-600"
                        : activity.color === "blue"
                        ? "text-blue-600"
                        : "text-purple-600"
                    }
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm">{activity.title}</p>
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                    {activity.description}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;