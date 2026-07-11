import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/Protectedroute";

// Public Pages
import Home from "./pages/common/Home";
import Login from "./pages/common/Login";
import Register from "./pages/common/Register";
import Internships from "./pages/common/Internships";
import About from "./pages/common/About";
import Contact from "./pages/common/Contact";

// Student Pages
import StudentDashboard from "./pages/student/Dashbord";
import StudentProfile from "./pages/student/Profile";
import StudentApplications from "./pages/student/Applications";
import StudentNotifications from "./pages/student/Notifications";

// Recruiter Pages
import RecruiterDashboard from "./pages/recruiter/Dashbord";
import RecruiterProfile from "./pages/recruiter/Profile";
import Applicants from "./pages/recruiter/Applicants";
import PostInternship from "./pages/recruiter/PostIntership";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashbord";
import AdminProfile from "./pages/admin/Profile";
import ManageStudents from "./pages/admin/ManageStudents";
import ManageRecruiters from "./pages/admin/ManageRecruiters";
import ManageInternships from "./pages/admin/ManageInternships";
import AdminNotifications from "./pages/admin/Notifications";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Student Routes */}
        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/profile"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/applications"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentApplications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/notifications"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentNotifications />
            </ProtectedRoute>
          }
        />

        {/* Recruiter Routes */}
        <Route
          path="/recruiter/dashboard"
          element={
            <ProtectedRoute allowedRole="recruiter">
              <RecruiterDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/recruiter/profile"
          element={
            <ProtectedRoute allowedRole="recruiter">
              <RecruiterProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/recruiter/post-internship"
          element={
            <ProtectedRoute allowedRole="recruiter">
              <PostInternship />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/profile"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/students"
          element={
            <ProtectedRoute allowedRole="admin">
              <ManageStudents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/recruiters"
          element={
            <ProtectedRoute allowedRole="admin">
              <ManageRecruiters />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/internships"
          element={
            <ProtectedRoute allowedRole="admin">
              <ManageInternships />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/notifications"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminNotifications />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
