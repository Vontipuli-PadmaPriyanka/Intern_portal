import React from "react";
import { Link } from "react-router-dom";
import {
  FaUserGraduate,
  FaBriefcase,
  FaClipboardList,
  FaBookmark,
  FaBell,
  FaSignOutAlt,
  FaSearch,
  FaHome,
} from "react-icons/fa";

function Dashboard() {
  const student = JSON.parse(
    localStorage.getItem("currentUser")
  );

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-64 bg-blue-900 text-white p-5">

        <h1 className="text-2xl font-bold mb-8 flex items-center gap-2">
          <FaUserGraduate />
          Student Panel
        </h1>

        <ul className="space-y-5">

          <li className="flex items-center gap-3 cursor-pointer hover:text-yellow-300">
            <Link to="/student/dashboard" className="flex items-center gap-3 w-full">
              <FaHome />
              Dashboard
            </Link>
          </li>

          <li className="flex items-center gap-3 cursor-pointer hover:text-yellow-300">
            <Link to="/student/profile" className="flex items-center gap-3 w-full">
              <FaUserGraduate />
              Profile
            </Link>
          </li>

          <li className="flex items-center gap-3 cursor-pointer hover:text-yellow-300">
            <Link to="/internships" className="flex items-center gap-3 w-full">
              <FaBriefcase />
              Browse Internships
            </Link>
          </li>

          <li className="flex items-center gap-3 cursor-pointer hover:text-yellow-300">
            <Link to="/student/applications" className="flex items-center gap-3 w-full">
              <FaClipboardList />
              Applications
            </Link>
          </li>

          <li className="flex items-center gap-3 cursor-pointer hover:text-yellow-300">
            <Link to="/internships" className="flex items-center gap-3 w-full">
              <FaBookmark />
              Saved Internships
            </Link>
          </li>

          <li className="flex items-center gap-3 cursor-pointer hover:text-yellow-300">
            <Link to="/student/notifications" className="flex items-center gap-3 w-full">
              <FaBell />
              Notifications
            </Link>
          </li>


        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">

        {/* Welcome */}
        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h2 className="text-3xl font-bold text-blue-700">
            Welcome, {student?.name || "Student"} 👋
          </h2>

          <p className="text-gray-600 mt-2">
            Find internships and track your applications.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">

          <div className="bg-white p-6 rounded-lg shadow">
            <FaBriefcase
              size={40}
              className="text-blue-600 mb-3"
            />
            <h3 className="text-2xl font-bold">25</h3>
            <p className="text-gray-600">
              Available Internships
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <FaClipboardList
              size={40}
              className="text-green-600 mb-3"
            />
            <h3 className="text-2xl font-bold">8</h3>
            <p className="text-gray-600">
              Applications Sent
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <FaBookmark
              size={40}
              className="text-purple-600 mb-3"
            />
            <h3 className="text-2xl font-bold">5</h3>
            <p className="text-gray-600">
              Saved Internships
            </p>
          </div>

        </div>

        {/* Search Section */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">

          <h2 className="text-xl font-bold mb-4">
            Search Internships
          </h2>

          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Search internships..."
              className="flex-1 border p-3 rounded"
            />

            <button className="bg-blue-600 text-white px-6 rounded flex items-center gap-2">
              <FaSearch />
              Search
            </button>
          </div>

        </div>

        {/* Recent Internships */}
        <div className="bg-white p-6 rounded-lg shadow">

          <h2 className="text-xl font-bold mb-5">
            Recommended Internships
          </h2>

          <div className="space-y-4">

            <div className="border rounded p-4">
              <h3 className="font-semibold text-lg">
                Frontend Developer Intern
              </h3>
              <p className="text-gray-600">
                ABC Technologies
              </p>
              <p className="text-green-600">
                ₹10,000/month
              </p>

              <Link
                to="/student/applications"
                className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded"
              >
                Apply Now
              </Link>
            </div>

            <div className="border rounded p-4">
              <h3 className="font-semibold text-lg">
                MERN Stack Intern
              </h3>
              <p className="text-gray-600">
                XYZ Solutions
              </p>
              <p className="text-green-600">
                ₹15,000/month
              </p>

              <Link
                to="/student/applications"
                className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded"
              >
                Apply Now
              </Link>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;