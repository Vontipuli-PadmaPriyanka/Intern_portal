import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUserGraduate,
  FaBuilding,
  FaUserShield,
  FaTachometerAlt,
  FaUser,
  FaBriefcase,
  FaClipboardList,
  FaBell,
  FaUsers,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  const navigate = useNavigate();

  const currentUser =
    JSON.parse(localStorage.getItem("currentUser")) || {};

  const role = currentUser.role;

  const logout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("userRole");
    navigate("/login");
  };

  return (
    <div className="w-64 min-h-screen bg-gray-900 text-white p-5">

      {/* Logo */}
      <div className="text-center mb-8">
        {role === "student" && (
          <FaUserGraduate className="mx-auto text-5xl text-blue-400 mb-3" />
        )}

        {role === "recruiter" && (
          <FaBuilding className="mx-auto text-5xl text-green-400 mb-3" />
        )}

        {role === "admin" && (
          <FaUserShield className="mx-auto text-5xl text-red-400 mb-3" />
        )}

        <h2 className="text-2xl font-bold">
          InternPortal
        </h2>

        <p className="text-gray-400 mt-2 capitalize">
          {role} Panel
        </p>
      </div>

      {/* Student Menu */}
      {role === "student" && (
        <div className="space-y-3">

          <Link
            to="/student/dashboard"
            className="flex items-center gap-3 p-3 rounded hover:bg-gray-700"
          >
            <FaTachometerAlt />
            Dashboard
          </Link>

          <Link
            to="/student/profile"
            className="flex items-center gap-3 p-3 rounded hover:bg-gray-700"
          >
            <FaUser />
            Profile
          </Link>

          <Link
            to="/student/applications"
            className="flex items-center gap-3 p-3 rounded hover:bg-gray-700"
          >
            <FaClipboardList />
            Applications
          </Link>

          <Link
            to="/student/notifications"
            className="flex items-center gap-3 p-3 rounded hover:bg-gray-700"
          >
            <FaBell />
            Notifications
          </Link>

        </div>
      )}

      {/* Recruiter Menu */}
      {role === "recruiter" && (
        <div className="space-y-3">

          <Link
            to="/recruiter/dashboard"
            className="flex items-center gap-3 p-3 rounded hover:bg-gray-700"
          >
            <FaTachometerAlt />
            Dashboard
          </Link>

          <Link
            to="/recruiter/profile"
            className="flex items-center gap-3 p-3 rounded hover:bg-gray-700"
          >
            <FaUser />
            Profile
          </Link>

          <Link
            to="/recruiter/post-internship"
            className="flex items-center gap-3 p-3 rounded hover:bg-gray-700"
          >
            <FaBriefcase />
            Post Internship
          </Link>

          <Link
            to="/recruiter/applicants"
            className="flex items-center gap-3 p-3 rounded hover:bg-gray-700"
          >
            <FaUsers />
            Applicants
          </Link>

        </div>
      )}

      {/* Admin Menu */}
      {role === "admin" && (
        <div className="space-y-3">

          <Link
            to="/admin/dashboard"
            className="flex items-center gap-3 p-3 rounded hover:bg-gray-700"
          >
            <FaTachometerAlt />
            Dashboard
          </Link>

          <Link
            to="/admin/profile"
            className="flex items-center gap-3 p-3 rounded hover:bg-gray-700"
          >
            <FaUser />
            Profile
          </Link>

          <Link
            to="/admin/students"
            className="flex items-center gap-3 p-3 rounded hover:bg-gray-700"
          >
            <FaUserGraduate />
            Students
          </Link>

          <Link
            to="/admin/recruiters"
            className="flex items-center gap-3 p-3 rounded hover:bg-gray-700"
          >
            <FaBuilding />
            Recruiters
          </Link>

          <Link
            to="/admin/internships"
            className="flex items-center gap-3 p-3 rounded hover:bg-gray-700"
          >
            <FaBriefcase />
            Internships
          </Link>

          <Link
            to="/admin/notifications"
            className="flex items-center gap-3 p-3 rounded hover:bg-gray-700"
          >
            <FaBell />
            Notifications
          </Link>

        </div>
      )}

      {/* Logout Button */}
      <div className="mt-10">
        <button
          onClick={logout}
          className="w-full bg-red-600 hover:bg-red-700 p-3 rounded flex items-center justify-center gap-2"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>

    </div>
  );
}

export default Sidebar;