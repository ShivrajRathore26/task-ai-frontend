import { Link, useLocation } from "react-router-dom";
import {
  MdDashboard,
  MdCheckCircle,
  MdCalendarToday,
  MdShowChart,
  MdHistory,
  MdGroup,
  MdPerson,
  MdSettings,
  MdNotifications,
  MdAdd,
  MdAutoAwesome,
} from "react-icons/md";

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { label: "Dashboard", path: "/dashboard", icon: MdDashboard },
    { label: "Tasks", path: "/tasks", icon: MdCheckCircle },
    { label: "Create Task", path: "/create-task", icon: MdAdd },
    { label: "Team", path: "/team", icon: MdGroup },
    { label: "Calendar", path: "/calendar", icon: MdCalendarToday },
    { label: "Analytics", path: "/analytics", icon: MdShowChart },
    { label: "AI Summary", path: "/ai-summary", icon: MdAutoAwesome },
    { label: "Notifications", path: "/notifications", icon: MdNotifications },
    { label: "Activity", path: "/activity", icon: MdHistory },
    { label: "Profile", path: "/profile", icon: MdPerson },
    { label: "Settings", path: "/settings", icon: MdSettings },
  ];

  return (
    <div className="w-64 bg-linear-to-b from-gray-900 to-gray-800 text-white min-h-screen p-6 fixed left-0 top-0 overflow-y-auto border-r border-gray-700">
      {/* Logo */}
      <Link to="/dashboard" className="flex items-center gap-3 mb-10 group">
        <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center group-hover:shadow-lg transition">
          <MdAutoAwesome size={24} className="text-white" />
        </div>
        <h1 className="text-2xl font-bold bg-linear-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          TaskAI
        </h1>
      </Link>

      {/* Menu Items */}
      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                active
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
              }`}
            >
              <Icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
              {active && (
                <div className="ml-auto w-2 h-2 bg-white rounded-full"></div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="mt-auto pt-6 border-t border-gray-700">
        <div className="bg-gray-800 rounded-lg p-4 text-center">
          <p className="text-xs text-gray-400 mb-2">Need help?</p>
          <p className="text-sm font-medium text-white mb-3">
            Check our documentation
          </p>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 rounded-lg transition">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;