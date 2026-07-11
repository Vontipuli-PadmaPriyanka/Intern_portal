import React from "react";
import {
  FaUserGraduate,
  FaEnvelope,
  FaPhone,
  FaUniversity,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaCode,
  FaEdit,
} from "react-icons/fa";

function Profile() {
  const student =
    JSON.parse(localStorage.getItem("currentUser")) || {};

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Profile Header */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-8">

        <div className="flex flex-col md:flex-row items-center gap-6">

          <div className="w-32 h-32 rounded-full bg-blue-600 flex items-center justify-center text-white">
            <FaUserGraduate size={60} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-blue-700">
              {student.name || "Student Name"}
            </h1>

            <p className="text-gray-600 mt-2">
              MERN Stack Developer
            </p>

            <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2">
              <FaEdit />
              Edit Profile
            </button>
          </div>

        </div>

      </div>

      {/* Personal Details */}
      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-bold mb-5 text-blue-700">
            Personal Information
          </h2>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <FaUserGraduate className="text-blue-600" />
              <span>{student.name || "Student Name"}</span>
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-red-500" />
              <span>{student.email || "student@gmail.com"}</span>
            </div>

            <div className="flex items-center gap-3">
              <FaPhone className="text-green-600" />
              <span>{student.phone || "9876543210"}</span>
            </div>

            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-red-600" />
              <span>{student.location || "Hyderabad"}</span>
            </div>

          </div>
        </div>

        {/* Academic Details */}
        <div className="bg-white shadow rounded-xl p-6">

          <h2 className="text-xl font-bold mb-5 text-blue-700">
            Academic Information
          </h2>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <FaUniversity className="text-purple-600" />
              <span>
                {student.college || "ABC Engineering College"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaGraduationCap className="text-orange-500" />
              <span>
                {student.degree || "B.Tech"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaCode className="text-green-600" />
              <span>
                MERN Stack, React, JavaScript
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* Skills Section */}
      <div className="bg-white shadow rounded-xl p-6 mt-6">

        <h2 className="text-xl font-bold mb-5 text-blue-700">
          Skills
        </h2>

        <div className="flex flex-wrap gap-3">

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
            React
          </span>

          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full">
            Node.js
          </span>

          <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full">
            JavaScript
          </span>

          <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full">
            MongoDB
          </span>

          <span className="bg-red-100 text-red-700 px-4 py-2 rounded-full">
            Express.js
          </span>

        </div>

      </div>

      {/* Resume Section */}
      <div className="bg-white shadow rounded-xl p-6 mt-6">

        <h2 className="text-xl font-bold mb-5 text-blue-700">
          Resume
        </h2>

        <button className="bg-green-600 text-white px-5 py-2 rounded">
          Upload Resume
        </button>

      </div>

    </div>
  );
}

export default Profile;