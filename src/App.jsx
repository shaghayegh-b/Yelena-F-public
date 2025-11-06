import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage";
import AuthCallback from "./components/Login/AuthCallback";
import Dashboard from "./components/Login/Dashboard";
import TokenPage from "./pages/TokenPage/TokenPage";

import Tutorial from "./pages/Tutorial/Tutorial";
import BugReport from "./pages/BugReport/BugReport";
import Feedback from "./pages/Feedback/Feedback";
import ProfilePage from "./pages/ProfilePage/ProfilePage";
import LeaderboardPage from "./pages/LeaderboardPage/LeaderboardPage";
import AllTask from "./pages/AllTask/AllTask";

// Admin pages
import AdminLogin from "./pages/Admin/AdminLogin/AdminLogin";
import { AdminAuthProvider } from "./context/AdminAuthProvider/AdminAuthProvider";
import AdminDashboard from "./pages/Admin/AdminDashboard/AdminDashboard";
import AdminUsersPage from "./pages/Admin/AdminUsersPage/AdminUsersPage";
import AdminUserProfile from "./pages/Admin/AdminUserProfile/AdminUserProfile";
import AdminFeedback from "./pages/Admin/AdminFeedback/AdminFeedback";
import AdminBugReports from "./pages/Admin/AdminBugReports/AdminBugReports";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/auth/callback" element={<AuthCallback />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/token-page" element={<TokenPage />} />
        <Route path="/tutorial" element={<Tutorial />} />
        <Route path="/tutorial/:subMenu" element={<Tutorial />} />
        <Route path="/bugreport" element={<BugReport />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route path="/alltask" element={<AllTask />} />

        {/* Admin pages */}
        <Route
          path="/admin/login"
          element={
            <AdminAuthProvider>
              <AdminLogin />
            </AdminAuthProvider>
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <AdminAuthProvider>
              <AdminDashboard />
            </AdminAuthProvider>
          }
        />
        <Route
          path="/admin/users/:id"
          element={
            <AdminAuthProvider>
              <AdminUserProfile />
            </AdminAuthProvider>
          }
        />
        <Route
          path="/admin/users"
          element={
            <AdminAuthProvider>
              <AdminUsersPage />
            </AdminAuthProvider>
          }
        />
        <Route
          path="/admin/feedbacks"
          element={
            <AdminAuthProvider>
              <AdminFeedback />
            </AdminAuthProvider>
          }
        />
        <Route
          path="/admin/bugreports"
          element={
            <AdminAuthProvider>
              <AdminBugReports />
            </AdminAuthProvider>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
