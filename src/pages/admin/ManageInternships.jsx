import React, { useState } from "react";
import {
  FaBriefcase,
  FaBuilding,
  FaMapMarkerAlt,
  FaRupeeSign,
  FaClock,
  FaUsers,
  FaEdit,
  FaTrash,
  FaSearch,
  FaCheckCircle,
} from "react-icons/fa";

function ManageInternships() {
  const [internships, setInternships] = useState(
    JSON.parse(localStorage.getItem("internships")) || [
      {
        id: 1,
        title: "Frontend Developer Intern",
        company: "ABC Technologies",
        location: "Hyderabad",
        stipend: "10000",
        duration: "3 Months",
        applicants: 12,
        status: "Active",
      },
      {
        id: 2,
        title: "MERN Stack Intern",
        company: "XYZ Solutions",
        location: "Bangalore",
        stipend: "15000",
        duration: "6 Months",
        applicants: 20,
        status: "Active",
      },
    ]
  );

  const deleteInternship = (id) => {
    const updatedList = internships.filter(
      (internship) => internship.id !== id
    );

    setInternships(updatedList);

    localStorage.setItem(
      "internships",
      JSON.stringify(updatedList)
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-6 flex items-center gap-4">
        <FaBriefcase className="text-red-600 text-4xl" />

        <div>
          <h1 className="text-3xl font-bold text-red-600">
            Manage Internships
          </h1>

          <p className="text-gray-500">
            View, update, and remove internships.
          </p>
        </div>
      </div>

      {/* Search Box */}
      <div className="bg-white rounded-xl shadow p-4 mb-6 flex items-center gap-3">
        <FaSearch className="text-gray-500" />

        <input
          type="text"
          placeholder="Search internships..."
          className="w-full outline-none"
        />
      </div>

      {/* Statistics */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <FaBriefcase
            className="mx-auto text-blue-600 mb-3"
            size={35}
          />
          <h2 className="text-3xl font-bold">
            {internships.length}
          </h2>
          <p className="text-gray-500">
            Total Internships
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <FaCheckCircle
            className="mx-auto text-green-600 mb-3"
            size={35}
          />
          <h2 className="text-3xl font-bold">
            {
              internships.filter(
                (item) => item.status === "Active"
              ).length
            }
          </h2>
          <p className="text-gray-500">
            Active Internships
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <FaUsers
            className="mx-auto text-purple-600 mb-3"
            size={35}
          />
          <h2 className="text-3xl font-bold">
            {internships.reduce(
              (total, item) => total + item.applicants,
              0
            )}
          </h2>
          <p className="text-gray-500">
            Total Applicants
          </p>
        </div>

      </div>

      {/* Internship Cards */}
      <div className="space-y-5">

        {internships.map((internship) => (
          <div
            key={internship.id}
            className="bg-white rounded-xl shadow p-6"
          >
            <div className="flex flex-col md:flex-row justify-between gap-6">

              {/* Left Side */}
              <div className="space-y-3">

                <h2 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
                  <FaBriefcase />
                  {internship.title}
                </h2>

                <p className="flex items-center gap-2 text-gray-600">
                  <FaBuilding className="text-green-600" />
                  {internship.company}
                </p>

                <p className="flex items-center gap-2 text-gray-600">
                  <FaMapMarkerAlt className="text-red-500" />
                  {internship.location}
                </p>

                <p className="flex items-center gap-2 text-gray-600">
                  <FaRupeeSign className="text-green-600" />
                  ₹{internship.stipend}/month
                </p>

                <p className="flex items-center gap-2 text-gray-600">
                  <FaClock className="text-orange-500" />
                  {internship.duration}
                </p>

                <p className="flex items-center gap-2 text-gray-600">
                  <FaUsers className="text-purple-600" />
                  {internship.applicants} Applicants
                </p>

              </div>

              {/* Right Side */}
              <div className="flex flex-col gap-3">

                <span className="bg-green-100 text-green-700 px-4 py-2 rounded text-center">
                  {internship.status}
                </span>

                <button className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700">
                  <FaEdit />
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteInternship(internship.id)
                  }
                  className="bg-red-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-red-700"
                >
                  <FaTrash />
                  Delete
                </button>

              </div>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

export default ManageInternships;