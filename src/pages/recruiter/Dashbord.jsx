import React from "react";
import { Link } from "react-router-dom";
import {
  FaBuilding,
  FaBriefcase,
  FaUserGraduate,
  FaClipboardCheck,
  FaPlusCircle,
  FaBell,
  FaEye,
  FaChartBar,
} from "react-icons/fa";

function RecruiterDashboard() {
  const recruiter =
    JSON.parse(localStorage.getItem("currentUser")) || {};

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Welcome Section */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-6 flex items-center gap-4">
        <div className="bg-blue-100 p-4 rounded-full">
          <FaBuilding className="text-4xl text-blue-600" />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-blue-700">
            Welcome, {recruiter.company || "Recruiter"}
          </h1>

          <p className="text-gray-500 mt-1">
            Manage internships and track applicants.
          </p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-6">

        <div className="bg-white shadow rounded-xl p-6">
          <FaBriefcase className="text-blue-600 text-4xl mb-3" />
          <h2 className="text-3xl font-bold">8</h2>
          <p className="text-gray-500">
            Active Internships
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <FaUserGraduate className="text-green-600 text-4xl mb-3" />
          <h2 className="text-3xl font-bold">42</h2>
          <p className="text-gray-500">
            Total Applicants
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <FaClipboardCheck className="text-purple-600 text-4xl mb-3" />
          <h2 className="text-3xl font-bold">15</h2>
          <p className="text-gray-500">
            Selected Students
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <FaBell className="text-orange-500 text-4xl mb-3" />
          <h2 className="text-3xl font-bold">6</h2>
          <p className="text-gray-500">
            New Notifications
          </p>
        </div>

      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow rounded-xl p-6 mb-6">

        <h2 className="text-2xl font-bold mb-5 text-blue-700">
          Quick Actions
        </h2>

        <div className="grid md:grid-cols-3 gap-4">

          <Link
            to="/recruiter/post-internship"
            className="bg-blue-600 text-white p-4 rounded-lg flex items-center justify-center gap-3 hover:bg-blue-700"
          >
            <FaPlusCircle />
            Post Internship
          </Link>

          <Link
            to="/recruiter/applicants"
            className="bg-green-600 text-white p-4 rounded-lg flex items-center justify-center gap-3 hover:bg-green-700"
          >
            <FaUserGraduate />
            View Applicants
          </Link>

          <Link
            to="/recruiter/profile"
            className="bg-purple-600 text-white p-4 rounded-lg flex items-center justify-center gap-3 hover:bg-purple-700"
          >
            <FaChartBar />
            Profile
          </Link>

        </div>

      </div>

      {/* Recent Internships */}
      <div className="bg-white shadow rounded-xl p-6 mb-6">

        <h2 className="text-2xl font-bold mb-5 text-blue-700">
          Posted Internships
        </h2>

        <div className="space-y-4">

          <div className="border rounded-lg p-4 flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-lg">
                Frontend Developer Intern
              </h3>
              <p className="text-gray-500">
                12 Applications Received
              </p>
            </div>

            <Link
              to="/recruiter/applicants"
              className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2"
            >
              <FaEye />
              View
            </Link>
          </div>

          <div className="border rounded-lg p-4 flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-lg">
                MERN Stack Intern
              </h3>
              <p className="text-gray-500">
                18 Applications Received
              </p>
            </div>

            <Link
              to="/recruiter/applicants"
              className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2"
            >
              <FaEye />
              View
            </Link>
          </div>

          <div className="border rounded-lg p-4 flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-lg">
                UI/UX Designer
              </h3>
              <p className="text-gray-500">
                8 Applications Received
              </p>
            </div>

            <Link
              to="/recruiter/applicants"
              className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2"
            >
              <FaEye />
              View
            </Link>
          </div>

        </div>

      </div>

      {/* Recent Activities */}
      <div className="bg-white shadow rounded-xl p-6">

        <h2 className="text-2xl font-bold mb-5 text-blue-700">
          Recent Activities
        </h2>

        <ul className="space-y-4">

          <li className="flex items-center gap-3">
            <FaUserGraduate className="text-green-600" />
            Rahul Kumar applied for Frontend Developer Intern.
          </li>

          <li className="flex items-center gap-3">
            <FaClipboardCheck className="text-purple-600" />
            Priya Sharma was selected for MERN Stack Intern.
          </li>

          <li className="flex items-center gap-3">
            <FaBell className="text-orange-500" />
            New application received for UI/UX Designer.
          </li>

        </ul>

      </div>

    </div>
  );
}

export default RecruiterDashboard;