import React from "react";
import {
  FaUserGraduate,
  FaEnvelope,
  FaPhone,
  FaUniversity,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaEye,
  FaDownload,
  FaBriefcase,
} from "react-icons/fa";

function Applicants() {
  const applicants = [
    {
      id: 1,
      name: "Rahul Kumar",
      email: "rahul@gmail.com",
      phone: "9876543210",
      college: "ABC Engineering College",
      location: "Hyderabad",
      internship: "Frontend Developer Intern",
      status: "Pending",
    },
    {
      id: 2,
      name: "Priya Sharma",
      email: "priya@gmail.com",
      phone: "9876543211",
      college: "XYZ College",
      location: "Bangalore",
      internship: "MERN Stack Intern",
      status: "Accepted",
    },
    {
      id: 3,
      name: "Arjun Reddy",
      email: "arjun@gmail.com",
      phone: "9876543212",
      college: "PQR University",
      location: "Chennai",
      internship: "UI/UX Designer",
      status: "Rejected",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Header */}
      <div className="bg-white shadow rounded-xl p-6 mb-8 flex items-center gap-4">
        <FaUserGraduate className="text-blue-600 text-4xl" />

        <div>
          <h1 className="text-3xl font-bold text-blue-700">
            Applicants
          </h1>
          <p className="text-gray-500">
            Manage students who applied for your internships.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">

        <div className="bg-white shadow rounded-xl p-6">
          <FaUserGraduate className="text-blue-600 text-4xl mb-3" />
          <h2 className="text-2xl font-bold">
            {applicants.length}
          </h2>
          <p className="text-gray-500">
            Total Applicants
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <FaCheckCircle className="text-green-600 text-4xl mb-3" />
          <h2 className="text-2xl font-bold">
            {
              applicants.filter(
                (app) => app.status === "Accepted"
              ).length
            }
          </h2>
          <p className="text-gray-500">
            Accepted
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <FaTimesCircle className="text-red-600 text-4xl mb-3" />
          <h2 className="text-2xl font-bold">
            {
              applicants.filter(
                (app) => app.status === "Rejected"
              ).length
            }
          </h2>
          <p className="text-gray-500">
            Rejected
          </p>
        </div>

      </div>

      {/* Applicant Cards */}
      <div className="space-y-6">

        {applicants.map((applicant) => (
          <div
            key={applicant.id}
            className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition"
          >
            <div className="flex justify-between flex-wrap gap-6">

              {/* Applicant Details */}
              <div>

                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FaUserGraduate className="text-blue-600" />
                  {applicant.name}
                </h2>

                <p className="flex items-center gap-2 mt-2 text-gray-600">
                  <FaEnvelope />
                  {applicant.email}
                </p>

                <p className="flex items-center gap-2 mt-2 text-gray-600">
                  <FaPhone />
                  {applicant.phone}
                </p>

                <p className="flex items-center gap-2 mt-2 text-gray-600">
                  <FaUniversity />
                  {applicant.college}
                </p>

                <p className="flex items-center gap-2 mt-2 text-gray-600">
                  <FaMapMarkerAlt />
                  {applicant.location}
                </p>

                <p className="flex items-center gap-2 mt-2 text-blue-600">
                  <FaBriefcase />
                  {applicant.internship}
                </p>

              </div>

              {/* Status and Actions */}
              <div className="flex flex-col gap-3">

                {applicant.status === "Accepted" && (
                  <span className="text-green-600 font-semibold flex items-center gap-2">
                    <FaCheckCircle />
                    Accepted
                  </span>
                )}

                {applicant.status === "Rejected" && (
                  <span className="text-red-600 font-semibold flex items-center gap-2">
                    <FaTimesCircle />
                    Rejected
                  </span>
                )}

                {applicant.status === "Pending" && (
                  <span className="text-yellow-600 font-semibold">
                    Pending
                  </span>
                )}

                <button className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2">
                  <FaEye />
                  View Profile
                </button>

                <button className="bg-green-600 text-white px-4 py-2 rounded flex items-center gap-2">
                  <FaCheckCircle />
                  Accept
                </button>

                <button className="bg-red-600 text-white px-4 py-2 rounded flex items-center gap-2">
                  <FaTimesCircle />
                  Reject
                </button>

                <button className="bg-gray-700 text-white px-4 py-2 rounded flex items-center gap-2">
                  <FaDownload />
                  Resume
                </button>

              </div>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

export default Applicants;