import React from "react";
import { Link } from "react-router-dom";
import {
  FaUserGraduate,
  FaBuilding,
  FaBriefcase,
  FaClipboardCheck,
  FaBell,
  FaChartBar,
  FaUsers,
  FaExclamationCircle,
} from "react-icons/fa";

function Dashboard() {
  const admin =
    JSON.parse(localStorage.getItem("currentUser")) || {};

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Welcome Section */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-6 flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
          <FaUsers className="text-red-600 text-3xl" />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-red-600">
            Welcome, {admin.name || "Administrator"}
          </h1>

          <p className="text-gray-500">
            Manage students, recruiters, internships and platform activities.
          </p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-6">

        <div className="bg-white rounded-xl shadow p-6">
          <FaUserGraduate className="text-blue-600 text-4xl mb-3" />
          <h2 className="text-3xl font-bold">500</h2>
          <p className="text-gray-500">
            Students
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <FaBuilding className="text-green-600 text-4xl mb-3" />
          <h2 className="text-3xl font-bold">100</h2>
          <p className="text-gray-500">
            Recruiters
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <FaBriefcase className="text-purple-600 text-4xl mb-3" />
          <h2 className="text-3xl font-bold">250</h2>
          <p className="text-gray-500">
            Internships
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <FaClipboardCheck className="text-orange-500 text-4xl mb-3" />
          <h2 className="text-3xl font-bold">180</h2>
          <p className="text-gray-500">
            Applications
          </p>
        </div>

      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow rounded-xl p-6 mb-6">

        <h2 className="text-2xl font-bold text-red-600 mb-5">
          Quick Actions
        </h2>

        <div className="grid md:grid-cols-4 gap-4">

          <Link
            to="/admin/students"
            className="bg-blue-600 text-white p-4 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700"
          >
            <FaUserGraduate />
            Students
          </Link>

          <Link
            to="/admin/recruiters"
            className="bg-green-600 text-white p-4 rounded-lg flex items-center justify-center gap-2 hover:bg-green-700"
          >
            <FaBuilding />
            Recruiters
          </Link>

          <Link
            to="/admin/internships"
            className="bg-purple-600 text-white p-4 rounded-lg flex items-center justify-center gap-2 hover:bg-purple-700"
          >
            <FaBriefcase />
            Internships
          </Link>

          <Link
            to="/admin/profile"
            className="bg-orange-500 text-white p-4 rounded-lg flex items-center justify-center gap-2 hover:bg-orange-600"
          >
            <FaChartBar />
            Profile
          </Link>

        </div>

      </div>

      {/* Recent Activities */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* Activities */}
        <div className="bg-white shadow rounded-xl p-6">

          <h2 className="text-2xl font-bold text-red-600 mb-5">
            Recent Activities
          </h2>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <FaUserGraduate className="text-blue-600" />
              New student registered.
            </div>

            <div className="flex items-center gap-3">
              <FaBuilding className="text-green-600" />
              New recruiter joined.
            </div>

            <div className="flex items-center gap-3">
              <FaBriefcase className="text-purple-600" />
              Internship posted successfully.
            </div>

            <div className="flex items-center gap-3">
              <FaClipboardCheck className="text-orange-500" />
              Application approved.
            </div>

          </div>

        </div>

        {/* Notifications */}
        <div className="bg-white shadow rounded-xl p-6">

          <h2 className="text-2xl font-bold text-red-600 mb-5">
            Notifications
          </h2>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <FaBell className="text-yellow-500" />
              5 new applications received.
            </div>

            <div className="flex items-center gap-3">
              <FaExclamationCircle className="text-red-500" />
              2 recruiter accounts require verification.
            </div>

            <div className="flex items-center gap-3">
              <FaBell className="text-blue-500" />
              New internship added.
            </div>

          </div>

        </div>

      </div>

      {/* System Overview */}
      <div className="bg-white shadow rounded-xl p-6 mt-6">

        <h2 className="text-2xl font-bold text-red-600 mb-5">
          System Overview
        </h2>

        <div className="grid md:grid-cols-3 gap-4">

          <div className="bg-gray-100 p-5 rounded-lg text-center">
            <FaUsers
              className="mx-auto text-red-500 mb-3"
              size={35}
            />
            <h3 className="text-2xl font-bold">
              600+
            </h3>
            <p>Total Users</p>
          </div>

          <div className="bg-gray-100 p-5 rounded-lg text-center">
            <FaChartBar
              className="mx-auto text-green-500 mb-3"
              size={35}
            />
            <h3 className="text-2xl font-bold">
              85%
            </h3>
            <p>Placement Rate</p>
          </div>

          <div className="bg-gray-100 p-5 rounded-lg text-center">
            <FaBriefcase
              className="mx-auto text-purple-500 mb-3"
              size={35}
            />
            <h3 className="text-2xl font-bold">
              250+
            </h3>
            <p>Internships Posted</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;