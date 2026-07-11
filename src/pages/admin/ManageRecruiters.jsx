import React, { useState } from "react";
import {
  FaBuilding,
  FaUserTie,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaUsers,
  FaSearch,
  FaEdit,
  FaTrash,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

function ManageRecruiters() {
  const [recruiters, setRecruiters] = useState(
    JSON.parse(localStorage.getItem("recruiters")) || [
      {
        id: 1,
        name: "Rahul Sharma",
        company: "ABC Technologies",
        email: "rahul@gmail.com",
        phone: "9876543210",
        location: "Hyderabad",
        status: "Active",
      },
      {
        id: 2,
        name: "Priya Verma",
        company: "XYZ Solutions",
        email: "priya@gmail.com",
        phone: "9876543211",
        location: "Bangalore",
        status: "Inactive",
      },
    ]
  );

  const deleteRecruiter = (id) => {
    const updatedRecruiters = recruiters.filter(
      (recruiter) => recruiter.id !== id
    );

    setRecruiters(updatedRecruiters);

    localStorage.setItem(
      "recruiters",
      JSON.stringify(updatedRecruiters)
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-6 flex items-center gap-4">
        <FaBuilding className="text-red-600 text-4xl" />

        <div>
          <h1 className="text-3xl font-bold text-red-600">
            Manage Recruiters
          </h1>

          <p className="text-gray-500">
            View, manage, and monitor recruiter accounts.
          </p>
        </div>
      </div>

      {/* Search Box */}
      <div className="bg-white shadow rounded-xl p-4 mb-6 flex items-center gap-3">
        <FaSearch className="text-gray-500" />

        <input
          type="text"
          placeholder="Search recruiters..."
          className="w-full outline-none"
        />
      </div>

      {/* Statistics */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <FaUsers
            className="mx-auto text-blue-600 mb-3"
            size={35}
          />
          <h2 className="text-3xl font-bold">
            {recruiters.length}
          </h2>
          <p className="text-gray-500">
            Total Recruiters
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <FaCheckCircle
            className="mx-auto text-green-600 mb-3"
            size={35}
          />
          <h2 className="text-3xl font-bold">
            {
              recruiters.filter(
                (r) => r.status === "Active"
              ).length
            }
          </h2>
          <p className="text-gray-500">
            Active Recruiters
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <FaTimesCircle
            className="mx-auto text-red-600 mb-3"
            size={35}
          />
          <h2 className="text-3xl font-bold">
            {
              recruiters.filter(
                (r) => r.status === "Inactive"
              ).length
            }
          </h2>
          <p className="text-gray-500">
            Inactive Recruiters
          </p>
        </div>

      </div>

      {/* Recruiter Cards */}
      <div className="space-y-5">

        {recruiters.map((recruiter) => (
          <div
            key={recruiter.id}
            className="bg-white shadow rounded-xl p-6"
          >
            <div className="flex flex-col md:flex-row justify-between gap-6">

              {/* Recruiter Details */}
              <div className="space-y-3">

                <h2 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
                  <FaUserTie />
                  {recruiter.name}
                </h2>

                <p className="flex items-center gap-2 text-gray-600">
                  <FaBuilding className="text-purple-600" />
                  {recruiter.company}
                </p>

                <p className="flex items-center gap-2 text-gray-600">
                  <FaEnvelope className="text-green-600" />
                  {recruiter.email}
                </p>

                <p className="flex items-center gap-2 text-gray-600">
                  <FaPhone className="text-blue-500" />
                  {recruiter.phone}
                </p>

                <p className="flex items-center gap-2 text-gray-600">
                  <FaMapMarkerAlt className="text-red-500" />
                  {recruiter.location}
                </p>

              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3">

                {recruiter.status === "Active" ? (
                  <span className="bg-green-100 text-green-700 px-4 py-2 rounded text-center flex items-center justify-center gap-2">
                    <FaCheckCircle />
                    Active
                  </span>
                ) : (
                  <span className="bg-red-100 text-red-700 px-4 py-2 rounded text-center flex items-center justify-center gap-2">
                    <FaTimesCircle />
                    Inactive
                  </span>
                )}

                <button className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700">
                  <FaEdit />
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteRecruiter(recruiter.id)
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

export default ManageRecruiters;