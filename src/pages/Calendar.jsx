import { useState } from "react";
import {
  MdChevronLeft,
  MdChevronRight,
  MdEventNote,
} from "react-icons/md";
import DashboardLayout from "../layouts/DashboardLayout";
import PageHeader from "../components/layout/PageHeader";
import Button from "../components/common/Button";

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1)
    );
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const days = [];

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <DashboardLayout>
      <PageHeader
        title="Calendar"
        description="View your tasks and deadlines"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={handlePrevMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <MdChevronLeft size={24} />
            </button>
            <h2 className="text-2xl font-bold text-gray-900">{monthName}</h2>
            <button
              onClick={handleNextMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <MdChevronRight size={24} />
            </button>
          </div>

          {/* Week Days Header */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {weekDays.map((day) => (
              <div
                key={day}
                className="text-center font-semibold text-gray-600 py-2"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-2">
            {days.map((day, index) => (
              <div
                key={index}
                className={`aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                  day === null
                    ? "bg-gray-50"
                    : day === new Date().getDate() &&
                      currentDate.getMonth() === new Date().getMonth() &&
                      currentDate.getFullYear() === new Date().getFullYear()
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "border border-gray-200 hover:bg-blue-50 cursor-pointer"
                }`}
              >
                {day}
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events Sidebar */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 h-fit">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <MdEventNote size={20} />
            Upcoming Events
          </h3>
          <div className="space-y-3">
            {[
              {
                date: "Dec 10",
                title: "Fix login page bugs",
                priority: "high",
              },
              {
                date: "Dec 12",
                title: "Optimize database",
                priority: "high",
              },
              {
                date: "Dec 14",
                title: "Mobile responsive",
                priority: "high",
              },
              {
                date: "Dec 15",
                title: "Design dashboard",
                priority: "high",
              },
              {
                date: "Dec 16",
                title: "Write unit tests",
                priority: "medium",
              },
            ].map((event, index) => (
              <div
                key={index}
                className="p-3 border border-gray-200 rounded-lg hover:shadow-md transition cursor-pointer"
              >
                <p className="text-xs text-gray-600 font-medium">{event.date}</p>
                <p className="text-sm font-medium text-gray-900 mt-1">
                  {event.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Calendar;
