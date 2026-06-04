import { useState } from "react";
import {
  MdCheckCircle,
  MdAssignmentTurnedIn,
  MdPeople,
  MdNotifications,
  MdDelete,
} from "react-icons/md";
import DashboardLayout from "../layouts/DashboardLayout";
import PageHeader from "../components/layout/PageHeader";
import Button from "../components/common/Button";
import { dummyNotifications } from "../utils/dummyData";

const Notifications = () => {
  const [notifications, setNotifications] = useState(dummyNotifications);

  const getNotificationIcon = (type) => {
    switch (type) {
      case "task-assigned":
        return <MdCheckCircle className="text-blue-600" size={20} />;
      case "task-completed":
        return <MdAssignmentTurnedIn className="text-green-600" size={20} />;
      case "team-joined":
        return <MdPeople className="text-purple-600" size={20} />;
      case "deadline-reminder":
        return <MdNotifications className="text-orange-600" size={20} />;
      default:
        return <MdNotifications className="text-gray-600" size={20} />;
    }
  };

  const handleDelete = (id) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <DashboardLayout>
      <PageHeader
        title="Notifications"
        description={`You have ${unreadCount} unread notifications`}
      >
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setNotifications(notifications.map((n) => ({ ...n, read: true })))}
        >
          Mark All as Read
        </Button>
      </PageHeader>

      {/* Notifications List */}
      <div className="space-y-3 max-w-2xl">
        {notifications.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <MdNotifications size={48} className="mx-auto text-gray-300 mb-3" />
            <p className="text-gray-500">No notifications yet</p>
          </div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow flex items-start gap-4 ${
                !notification.read ? "border-blue-300 bg-blue-50" : ""
              }`}
            >
              <div className="flex-shrink-0 p-2 rounded-lg bg-gray-100">
                {getNotificationIcon(notification.type)}
              </div>

              <div className="flex-1 min-w-0">
                <p
                  className={`font-medium text-gray-900 ${
                    !notification.read ? "font-bold" : ""
                  }`}
                >
                  {notification.title}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {notification.message}
                </p>
                <p className="text-xs text-gray-500 mt-2">{notification.time}</p>
              </div>

              <div className="flex-shrink-0 flex gap-2">
                {!notification.read && (
                  <div className="w-3 h-3 bg-blue-600 rounded-full mt-1.5"></div>
                )}
                <button
                  onClick={() => handleDelete(notification.id)}
                  className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition"
                >
                  <MdDelete size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </DashboardLayout>
  );
};

export default Notifications;
