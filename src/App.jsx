import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage";
import AuthCallback from "./components/Login/AuthCallback";
import Dashboard from "./components/Login/Dashboard";
import TokenPage from "./pages/TokenPage/TokenPage";

import Tutorial from "./pages/Tutorial/Tutorial";
import BugReport from "./pages/BugReport/BugReport";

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

      </Routes>
    </Router>
  );
}

export default App;
