



import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "./components/context/AuthContext";

import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import AdminDashboard from "./components/Dashboard/Admin";
import EmployeeDashboard from "./components/Dashboard/Employee";
import Layout from "./Layout/Layout";

function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  if (!currentUser) return <Login />; // agar login nahi to login show karo
  return children;
}

function DashboardWrapper() {
  const { currentUser } = useAuth();
  const Dashboard =
    currentUser?.role === "admin" ? AdminDashboard : EmployeeDashboard;

  return (
    <Layout>
      <Dashboard />
    </Layout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* LOGIN */}
          <Route path="/" element={<Login />} />

          {/* SIGNUP */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/employee" element={<EmployeeDashboard />} />

          {/* PROTECTED DASHBOARD */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardWrapper />
              </ProtectedRoute>
            }
          />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
