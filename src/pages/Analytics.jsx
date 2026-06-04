import { MdTrendingUp } from "react-icons/md";
import DashboardLayout from "../layouts/DashboardLayout";
import PageHeader from "../components/layout/PageHeader";
import StatCard from "../components/cards/StatCard";
import {
  TaskCompletionChart,
  PerformanceChart,
  WeeklyProductivityChart,
} from "../components/charts/TaskChart";

const Analytics = () => {
  return (
    <DashboardLayout>
      <PageHeader
        title="Analytics"
        description="Track your team's performance and productivity"
      />

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Projects"
          value="12"
          change={15}
          icon={MdTrendingUp}
          color="blue"
        />
        <StatCard
          title="Tasks Completed"
          value="485"
          change={22}
          icon={MdTrendingUp}
          color="green"
        />
        <StatCard
          title="Team Efficiency"
          value="87%"
          change={5}
          icon={MdTrendingUp}
          color="purple"
        />
        <StatCard
          title="Productivity Score"
          value="92"
          change={8}
          icon={MdTrendingUp}
          color="orange"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <TaskCompletionChart />
        <PerformanceChart />
      </div>

      {/* Additional Chart */}
      <div>
        <WeeklyProductivityChart />
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-sm font-bold text-gray-600 uppercase mb-2">
            Average Completion Time
          </h3>
          <p className="text-3xl font-bold text-gray-900">2.5 days</p>
          <p className="text-sm text-green-600 mt-2">↓ 0.5 days from last month</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-sm font-bold text-gray-600 uppercase mb-2">
            Team Collaboration
          </h3>
          <p className="text-3xl font-bold text-gray-900">156 interactions</p>
          <p className="text-sm text-green-600 mt-2">↑ 42 from last month</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-sm font-bold text-gray-600 uppercase mb-2">
            On-Time Delivery
          </h3>
          <p className="text-3xl font-bold text-gray-900">94%</p>
          <p className="text-sm text-green-600 mt-2">↑ 3% from last month</p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
