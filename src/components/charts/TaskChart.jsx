import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

// Task Completion Chart
export const TaskCompletionChart = () => {
  const data = [
    { name: "Jan", completed: 65, pending: 35 },
    { name: "Feb", completed: 75, pending: 25 },
    { name: "Mar", completed: 85, pending: 15 },
    { name: "Apr", completed: 78, pending: 22 },
    { name: "May", completed: 90, pending: 10 },
    { name: "Jun", completed: 88, pending: 12 },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Task Completion Rate</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="completed" fill="#10b981" name="Completed" />
          <Bar dataKey="pending" fill="#f59e0b" name="Pending" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// Weekly Productivity Chart
export const WeeklyProductivityChart = () => {
  const data = [
    { name: "Mon", productivity: 78 },
    { name: "Tue", productivity: 82 },
    { name: "Wed", productivity: 75 },
    { name: "Thu", productivity: 88 },
    { name: "Fri", productivity: 85 },
    { name: "Sat", productivity: 60 },
    { name: "Sun", productivity: 65 },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Weekly Productivity</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="productivity"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ fill: "#3b82f6", r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

// Performance Chart
export const PerformanceChart = () => {
  const data = [
    { name: "Week 1", performance: 72 },
    { name: "Week 2", performance: 78 },
    { name: "Week 3", performance: 85 },
    { name: "Week 4", performance: 81 },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Monthly Performance</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="performance"
            stroke="#8b5cf6"
            strokeWidth={2}
            dot={{ fill: "#8b5cf6", r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
