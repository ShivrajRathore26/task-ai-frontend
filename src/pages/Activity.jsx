import { MdHistory, MdCheck, MdEdit, MdDelete, MdAdd, MdPersonAdd } from "react-icons/md";
import DashboardLayout from "../layouts/DashboardLayout";
import PageHeader from "../components/layout/PageHeader";
import { dummyActivityLog } from "../utils/dummyData";

const Activity = () => {
  const getActivityIcon = (action) => {
    switch (action) {
      case "Task Created":
        return <MdAdd className="text-blue-600" size={20} />;
      case "Task Updated":
        return <MdEdit className="text-yellow-600" size={20} />;
      case "Task Completed":
        return <MdCheck className="text-green-600" size={20} />;
      case "Task Deleted":
        return <MdDelete className="text-red-600" size={20} />;
      case "User Joined":
        return <MdPersonAdd className="text-purple-600" size={20} />;
      default:
        return <MdHistory className="text-gray-600" size={20} />;
    }
  };

  const getActionColor = (action) => {
    switch (action) {
      case "Task Created":
        return "bg-blue-50 border-blue-200";
      case "Task Updated":
        return "bg-yellow-50 border-yellow-200";
      case "Task Completed":
        return "bg-green-50 border-green-200";
      case "Task Deleted":
        return "bg-red-50 border-red-200";
      case "User Joined":
        return "bg-purple-50 border-purple-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Activity Log"
        description="View all activities and changes in your workspace"
      />

      {/* Activity Timeline */}
      <div className="max-w-2xl space-y-4">
        {dummyActivityLog.map((activity, index) => (
          <div
            key={index}
            className={`border ${getActionColor(activity.action)} rounded-xl p-4 flex gap-4 items-start hover:shadow-md transition-shadow`}
          >
            {/* Icon */}
            <div className="shrink-0 mt-1">
              {getActivityIcon(activity.action)}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-bold text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-700 mt-1">
                    <span className="font-medium">{activity.title}</span>
                    {activity.user && (
                      <>
                        {" "}
                        by <span className="font-medium">{activity.user}</span>
                      </>
                    )}
                  </p>
                  <p className="text-xs text-gray-600 mt-2">{activity.time}</p>
                </div>
              </div>
            </div>

            {/* Date Badge */}
            <div className="text-right shrink-0">
              <p className="text-xs font-medium text-gray-600">
                {activity.time.split(" ")[0]}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="mt-8 text-center">
        <button className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-900 font-medium hover:bg-gray-50 transition">
          Load More Activity
        </button>
      </div>
    </DashboardLayout>
  );
};

export default Activity;
