import React from "react";
import {
  FaBuilding,
  FaUserTie,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGlobe,
  FaIndustry,
  FaEdit,
  FaBriefcase,
} from "react-icons/fa";

function Profile() {
  const recruiter =
    JSON.parse(localStorage.getItem("currentUser")) || {};

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Profile Header */}
      <div className="bg-white shadow-lg rounded-xl p-8 mb-8">

        <div className="flex flex-col md:flex-row items-center gap-6">

          <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center">
            <FaBuilding
              className="text-blue-600"
              size={60}
            />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-blue-700">
              {recruiter.company || "Company Name"}
            </h1>

            <p className="text-gray-500 mt-2 flex items-center gap-2">
              <FaUserTie />
              HR Recruiter
            </p>

            <button className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
              <FaEdit />
              Edit Profile
            </button>
          </div>

        </div>

      </div>

      {/* Company Details */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* Left Card */}
        <div className="bg-white shadow rounded-xl p-6">

          <h2 className="text-2xl font-bold text-blue-700 mb-5">
            Company Information
          </h2>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <FaBuilding className="text-blue-600" />
              <span>
                {recruiter.company || "ABC Technologies"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaIndustry className="text-purple-600" />
              <span>
                {recruiter.industry ||
                  "Information Technology"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-red-500" />
              <span>
                {recruiter.location || "Hyderabad"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaGlobe className="text-green-600" />
              <span>
                {recruiter.website ||
                  "www.abctechnologies.com"}
              </span>
            </div>

          </div>

        </div>

        {/* Right Card */}
        <div className="bg-white shadow rounded-xl p-6">

          <h2 className="text-2xl font-bold text-blue-700 mb-5">
            Contact Information
          </h2>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <FaUserTie className="text-orange-500" />
              <span>
                {recruiter.name || "Recruiter Name"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-red-500" />
              <span>
                {recruiter.email ||
                  "hr@abctechnologies.com"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaPhone className="text-green-600" />
              <span>
                {recruiter.phone || "9876543210"}
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* Statistics */}
      <div className="bg-white shadow rounded-xl p-6 mt-6">

        <h2 className="text-2xl font-bold text-blue-700 mb-5">
          Company Statistics
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-gray-50 p-6 rounded-lg text-center">
            <FaBriefcase
              className="text-blue-600 mx-auto mb-3"
              size={35}
            />

            <h3 className="text-3xl font-bold">
              12
            </h3>

            <p className="text-gray-500">
              Active Internships
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg text-center">
            <FaUserTie
              className="text-green-600 mx-auto mb-3"
              size={35}
            />

            <h3 className="text-3xl font-bold">
              58
            </h3>

            <p className="text-gray-500">
              Total Applicants
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg text-center">
            <FaBuilding
              className="text-purple-600 mx-auto mb-3"
              size={35}
            />

            <h3 className="text-3xl font-bold">
              5 Years
            </h3>

            <p className="text-gray-500">
              Company Experience
            </p>
          </div>

        </div>

      </div>

      {/* About Company */}
      <div className="bg-white shadow rounded-xl p-6 mt-6">

        <h2 className="text-2xl font-bold text-blue-700 mb-5">
          About Company
        </h2>

        <p className="text-gray-600 leading-7">
          {recruiter.description ||
            "ABC Technologies is a leading software company providing web and mobile application development services. We are passionate about helping students gain industry experience through internships and training opportunities."}
        </p>

      </div>

    </div>
  );
}

export default Profile;