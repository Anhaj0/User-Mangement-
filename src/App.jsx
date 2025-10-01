import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Profile from "./pages/Profile.jsx";
import RoleManagement from "./pages/RoleManagement.jsx";
import PasswordReset from "./pages/PasswordReset.jsx";
import StudentSearch from "./pages/StudentSearch.jsx";
import DeactivateAccounts from "./pages/DeactivateAccounts.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import DashboardAdmin from "./pages/DashboardAdmin.jsx";
import DashboardStudent from "./pages/DashboardStudent.jsx";
import Chat from "./pages/Chat.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { useAuth } from "./context/Auth.jsx";
import { seedIfEmpty } from "./api/mockApi.js";
import bg from "./assets/usermanagement.png";   // <— your image

seedIfEmpty();

function DashboardRouter() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return user.role === "ADMIN" ? <DashboardAdmin /> : <DashboardStudent />;
}

export default function App() {
  return (
    <>
      {/* Background image layer */}
      <div className="app-bg" style={{ backgroundImage: `url(${bg})` }} />

      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Public */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/password" element={<PasswordReset />} />

          {/* After login */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardRouter />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/search"
            element={
              <ProtectedRoute>
                <StudentSearch />
              </ProtectedRoute>
            }
          />
          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <Chat />
              </ProtectedRoute>
            }
          />

          {/* Admin-only */}
          <Route
            path="/roles"
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                <RoleManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/deactivate"
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                <DeactivateAccounts />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<div>Not found</div>} />
        </Routes>
      </div>
    </>
  );
}
