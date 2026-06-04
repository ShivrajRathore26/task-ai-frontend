import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Auth
import Login from "../pages/auth/Login";

// Dashboard & Main
import Dashboard from "../pages/Dashboard";

// Task Management
import Tasks from "../pages/Tasks";
import CreateTask from "../pages/CreateTask";
import TaskDetails from "../pages/TaskDetails";

// Team & Collaboration
import Team from "../pages/Team";

// User Pages
import Profile from "../pages/Profile";
import Notifications from "../pages/Notifications";
import Settings from "../pages/Settings";

// Features
import AISummary from "../pages/AISummary";
import Calendar from "../pages/Calendar";
import Analytics from "../pages/Analytics";
import Activity from "../pages/Activity";

// Error
import NotFound from "../pages/NotFound";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root to dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" />} />

        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Task Management */}
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/create-task" element={<CreateTask />} />
        <Route path="/create-task/:id" element={<CreateTask />} />
        <Route path="/task-details/:id" element={<TaskDetails />} />

        {/* Team & Collaboration */}
        <Route path="/team" element={<Team />} />

        {/* User Pages */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/settings" element={<Settings />} />

        {/* Features */}
        <Route path="/ai-summary" element={<AISummary />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/activity" element={<Activity />} />

        {/* 404 - Must be last */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;