import React from "react";
import {
  FaBriefcase,
  FaBuilding,
  FaCalendarAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaHourglassHalf,
  FaEye,
} from "react-icons/fa";

function ApplicationTable() {
  const applications =
    JSON.parse(localStorage.getItem("applications")) || [
      {
        id: 1,
        internship: "Frontend Developer Intern",
        company: "ABC Technologies",
        appliedDate: "20 June 2026",
        status: "Accepted",
      },
      {
        id: 2,
        internship: "MERN Stack Intern",
        company: "XYZ Solutions",
        appliedDate: "22 June 2026",
        status: "Pending",
      },
      {
        id: 3,
        internship: "UI/UX Designer",
        company: "Design Studio",
        appliedDate: "24 June 2026",
        status: "Rejected",
      },
    ];

  const getStatus = (status) => {
    if (status === "Accepted") {
      return (
        <span className="flex items-center gap-2 text-green-600 font-medium">
          <FaCheckCircle />
          Accepted
        </span>
      );
    }

    if (status === "Rejected") {
      return (
        <span className="flex items-center gap-2 text-red-600 font-medium">
          <FaTimesCircle />
          Rejected
        </span>
      );
    }

    return (
      <span className="flex items-center gap-2 text-yellow-600 font-medium">
        <FaHourglassHalf />
        Pending
      </span>
    );
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6">

      <h2 className="text-2xl font-bold text-blue-600 mb-6">
        Application Details
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full border-collapse">

          <thead>
            <tr className="bg-blue-600 text-white">

              <th className="p-4 text-left">
                Internship
              </th>

              <th className="p-4 text-left">
                Company
              </th>

              <th className="p-4 text-left">
                Applied Date
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-center">
                Action
              </th>

            </tr>
          </thead>

          <tbody>

            {applications.map((application) => (
              <tr
                key={application.id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <FaBriefcase className="text-blue-600" />
                    {application.internship}
                  </div>
                </td>

                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <FaBuilding className="text-green-600" />
                    {application.company}
                  </div>
                </td>

                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt className="text-purple-600" />
                    {application.appliedDate}
                  </div>
                </td>

                <td className="p-4">
                  {getStatus(application.status)}
                </td>

                <td className="p-4 text-center">
                  <button className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 mx-auto hover:bg-blue-700">
                    <FaEye />
                    View
                  </button>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ApplicationTable;