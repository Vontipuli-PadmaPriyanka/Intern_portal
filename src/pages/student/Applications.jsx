import React from "react";
import {
  FaBriefcase,
  FaBuilding,
  FaMapMarkerAlt,
  FaRupeeSign,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaHourglassHalf,
  FaEye,
} from "react-icons/fa";

function Applications() {
  const applications = [
    {
      id: 1,
      company: "ABC Technologies",
      position: "Frontend Developer Intern",
      location: "Hyderabad",
      stipend: "10,000",
      appliedDate: "20 June 2026",
      status: "Accepted",
    },
    {
      id: 2,
      company: "XYZ Solutions",
      position: "MERN Stack Intern",
      location: "Bangalore",
      stipend: "15,000",
      appliedDate: "18 June 2026",
      status: "Pending",
    },
    {
      id: 3,
      company: "Design Studio",
      position: "UI/UX Designer",
      location: "Remote",
      stipend: "12,000",
      appliedDate: "15 June 2026",
      status: "Rejected",
    },
  ];

  const getStatus = (status) => {
    switch (status) {
      case "Accepted":
        return (
          <span className="flex items-center gap-2 text-green-600 font-semibold">
            <FaCheckCircle />
            Accepted
          </span>
        );

      case "Rejected":
        return (
          <span className="flex items-center gap-2 text-red-600 font-semibold">
            <FaTimesCircle />
            Rejected
          </span>
        );

      default:
        return (
          <span className="flex items-center gap-2 text-yellow-600 font-semibold">
            <FaHourglassHalf />
            Pending
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Page Header */}
      <div className="bg-white shadow rounded-xl p-6 mb-8 flex items-center gap-4">
        <FaBriefcase className="text-blue-600 text-4xl" />

        <div>
          <h1 className="text-3xl font-bold text-blue-700">
            My Applications
          </h1>

          <p className="text-gray-500">
            Track all your internship applications.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">

        <div className="bg-white p-6 rounded-xl shadow">
          <FaBriefcase className="text-blue-600 text-4xl mb-3" />
          <h2 className="text-2xl font-bold">
            {applications.length}
          </h2>
          <p className="text-gray-500">
            Total Applications
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <FaCheckCircle className="text-green-600 text-4xl mb-3" />
          <h2 className="text-2xl font-bold">
            {
              applications.filter(
                (app) => app.status === "Accepted"
              ).length
            }
          </h2>
          <p className="text-gray-500">
            Accepted
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <FaHourglassHalf className="text-yellow-600 text-4xl mb-3" />
          <h2 className="text-2xl font-bold">
            {
              applications.filter(
                (app) => app.status === "Pending"
              ).length
            }
          </h2>
          <p className="text-gray-500">
            Pending
          </p>
        </div>

      </div>

      {/* Application Cards */}
      <div className="space-y-5">

        {applications.map((app) => (
          <div
            key={app.id}
            className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition"
          >
            <div className="flex justify-between items-start flex-wrap gap-4">

              <div>
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FaBriefcase className="text-blue-600" />
                  {app.position}
                </h2>

                <p className="flex items-center gap-2 mt-2 text-gray-600">
                  <FaBuilding />
                  {app.company}
                </p>

                <p className="flex items-center gap-2 mt-2 text-gray-600">
                  <FaMapMarkerAlt />
                  {app.location}
                </p>

                <p className="flex items-center gap-2 mt-2 text-green-600">
                  <FaRupeeSign />
                  {app.stipend}/month
                </p>

                <p className="flex items-center gap-2 mt-2 text-gray-500">
                  <FaClock />
                  Applied on: {app.appliedDate}
                </p>
              </div>

              <div className="text-right space-y-3">
                {getStatus(app.status)}

                <button className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2">
                  <FaEye />
                  View Details
                </button>
              </div>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

export default Applications;