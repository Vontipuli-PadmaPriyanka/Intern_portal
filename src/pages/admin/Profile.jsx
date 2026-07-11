import React from "react";
import {
  FaUserShield,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaEdit,
  FaUserGraduate,
  FaBuilding,
  FaBriefcase,
  FaClipboardCheck,
} from "react-icons/fa";

function Profile() {
  const admin =
    JSON.parse(localStorage.getItem("currentUser")) || {};

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Profile Header */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-6">

        <div className="flex flex-col md:flex-row items-center gap-6">

          {/* Avatar */}
          <div className="w-32 h-32 rounded-full bg-red-100 flex items-center justify-center">
            <FaUserShield
              size={60}
              className="text-red-600"
            />
          </div>

          {/* Details */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-red-600">
              {admin.name || "Administrator"}
            </h1>

            <p className="text-gray-500 mt-2">
              System Administrator
            </p>

            <button className="mt-4 bg-red-600 text-white px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-red-700">
              <FaEdit />
              Edit Profile
            </button>
          </div>

        </div>

      </div>

      {/* Personal Information */}
      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-white shadow rounded-xl p-6">

          <h2 className="text-2xl font-bold text-red-600 mb-5">
            Personal Information
          </h2>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <FaUser className="text-blue-600" />
              <span>
                {admin.name || "Admin User"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-green-600" />
              <span>
                {admin.email || "admin@gmail.com"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaPhone className="text-purple-600" />
              <span>
                {admin.phone || "9876543210"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-red-500" />
              <span>
                {admin.location || "Hyderabad"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaCalendarAlt className="text-orange-500" />
              <span>
                Joined: January 2026
              </span>
            </div>

          </div>

        </div>

        {/* Role Information */}
        <div className="bg-white shadow rounded-xl p-6">

          <h2 className="text-2xl font-bold text-red-600 mb-5">
            Role Information
          </h2>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <FaUserShield className="text-red-600" />
              <span>Administrator</span>
            </div>

            <div className="flex items-center gap-3">
              <FaClipboardCheck className="text-green-600" />
              <span>Manage Applications</span>
            </div>

            <div className="flex items-center gap-3">
              <FaUserGraduate className="text-blue-600" />
              <span>Manage Students</span>
            </div>

            <div className="flex items-center gap-3">
              <FaBuilding className="text-purple-600" />
              <span>Manage Recruiters</span>
            </div>

            <div className="flex items-center gap-3">
              <FaBriefcase className="text-orange-500" />
              <span>Manage Internships</span>
            </div>

          </div>

        </div>

      </div>

      {/* Statistics */}
      <div className="bg-white shadow rounded-xl p-6 mt-6">

        <h2 className="text-2xl font-bold text-red-600 mb-5">
          System Statistics
        </h2>

        <div className="grid md:grid-cols-4 gap-5">

          <div className="bg-gray-100 p-5 rounded-lg text-center">
            <FaUserGraduate
              size={35}
              className="mx-auto text-blue-600 mb-3"
            />
            <h3 className="text-2xl font-bold">
              500
            </h3>
            <p>Students</p>
          </div>

          <div className="bg-gray-100 p-5 rounded-lg text-center">
            <FaBuilding
              size={35}
              className="mx-auto text-green-600 mb-3"
            />
            <h3 className="text-2xl font-bold">
              100
            </h3>
            <p>Recruiters</p>
          </div>

          <div className="bg-gray-100 p-5 rounded-lg text-center">
            <FaBriefcase
              size={35}
              className="mx-auto text-purple-600 mb-3"
            />
            <h3 className="text-2xl font-bold">
              250
            </h3>
            <p>Internships</p>
          </div>

          <div className="bg-gray-100 p-5 rounded-lg text-center">
            <FaClipboardCheck
              size={35}
              className="mx-auto text-orange-500 mb-3"
            />
            <h3 className="text-2xl font-bold">
              180
            </h3>
            <p>Applications</p>
          </div>

        </div>

      </div>

      {/* About Admin */}
      <div className="bg-white shadow rounded-xl p-6 mt-6">

        <h2 className="text-2xl font-bold text-red-600 mb-4">
          About Administrator
        </h2>

        <p className="text-gray-600 leading-7">
          The administrator is responsible for managing students,
          recruiters, internships, applications, and overall system
          activities. This role ensures that the internship portal
          runs smoothly and maintains the quality of opportunities
          available to students.
        </p>

      </div>

    </div>
  );
}

export default Profile;