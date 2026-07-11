import React, { useState } from "react";
import {
  FaUserGraduate,
  FaEnvelope,
  FaPhone,
  FaUniversity,
  FaMapMarkerAlt,
  FaSearch,
  FaEdit,
  FaTrash,
  FaCheckCircle,
  FaTimesCircle,
  FaUsers,
  FaBriefcase,
} from "react-icons/fa";

function ManageStudents() {
  const [students, setStudents] = useState(
    JSON.parse(localStorage.getItem("students")) || [
      {
        id: 1,
        name: "Rahul Kumar",
        email: "rahul@gmail.com",
        phone: "9876543210",
        college: "ABC Engineering College",
        location: "Hyderabad",
        applications: 5,
        status: "Active",
      },
      {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        phone: "9876543211",
        college: "XYZ University",
        location: "Bangalore",
        applications: 3,
        status: "Inactive",
      },
    ]
  );

  const deleteStudent = (id) => {
    const updatedStudents = students.filter(
      (student) => student.id !== id
    );

    setStudents(updatedStudents);

    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-6 flex items-center gap-4">
        <FaUserGraduate className="text-red-600 text-4xl" />

        <div>
          <h1 className="text-3xl font-bold text-red-600">
            Manage Students
          </h1>

          <p className="text-gray-500">
            View, manage, and monitor student accounts.
          </p>
        </div>
      </div>

      {/* Search Box */}
      <div className="bg-white shadow rounded-xl p-4 mb-6 flex items-center gap-3">
        <FaSearch className="text-gray-500" />

        <input
          type="text"
          placeholder="Search students..."
          className="w-full outline-none"
        />
      </div>

      {/* Statistics */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">

        <div className="bg-white shadow rounded-xl p-6 text-center">
          <FaUsers
            className="mx-auto text-blue-600 mb-3"
            size={35}
          />
          <h2 className="text-3xl font-bold">
            {students.length}
          </h2>
          <p className="text-gray-500">
            Total Students
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center">
          <FaCheckCircle
            className="mx-auto text-green-600 mb-3"
            size={35}
          />
          <h2 className="text-3xl font-bold">
            {
              students.filter(
                (student) =>
                  student.status === "Active"
              ).length
            }
          </h2>
          <p className="text-gray-500">
            Active Students
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center">
          <FaBriefcase
            className="mx-auto text-purple-600 mb-3"
            size={35}
          />
          <h2 className="text-3xl font-bold">
            {students.reduce(
              (total, student) =>
                total + student.applications,
              0
            )}
          </h2>
          <p className="text-gray-500">
            Total Applications
          </p>
        </div>

      </div>

      {/* Student Cards */}
      <div className="space-y-5">

        {students.map((student) => (
          <div
            key={student.id}
            className="bg-white shadow rounded-xl p-6"
          >
            <div className="flex flex-col md:flex-row justify-between gap-6">

              {/* Student Details */}
              <div className="space-y-3">

                <h2 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
                  <FaUserGraduate />
                  {student.name}
                </h2>

                <p className="flex items-center gap-2 text-gray-600">
                  <FaEnvelope className="text-green-600" />
                  {student.email}
                </p>

                <p className="flex items-center gap-2 text-gray-600">
                  <FaPhone className="text-blue-500" />
                  {student.phone}
                </p>

                <p className="flex items-center gap-2 text-gray-600">
                  <FaUniversity className="text-purple-600" />
                  {student.college}
                </p>

                <p className="flex items-center gap-2 text-gray-600">
                  <FaMapMarkerAlt className="text-red-500" />
                  {student.location}
                </p>

                <p className="flex items-center gap-2 text-gray-600">
                  <FaBriefcase className="text-orange-500" />
                  {student.applications} Applications
                </p>

              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3">

                {student.status === "Active" ? (
                  <span className="bg-green-100 text-green-700 px-4 py-2 rounded flex items-center justify-center gap-2">
                    <FaCheckCircle />
                    Active
                  </span>
                ) : (
                  <span className="bg-red-100 text-red-700 px-4 py-2 rounded flex items-center justify-center gap-2">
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
                    deleteStudent(student.id)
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

export default ManageStudents;