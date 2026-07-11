import React from "react";
import {
  FaBell,
  FaBriefcase,
  FaCheckCircle,
  FaTimesCircle,
  FaBuilding,
  FaClock,
} from "react-icons/fa";

function Notifications() {
  const notifications = [
    {
      id: 1,
      type: "application",
      icon: <FaCheckCircle className="text-green-500" />,
      message:
        "Your application for Frontend Developer Intern has been shortlisted.",
      time: "2 hours ago",
    },
    {
      id: 2,
      type: "internship",
      icon: <FaBriefcase className="text-blue-500" />,
      message:
        "New MERN Stack Internship posted by ABC Technologies.",
      time: "5 hours ago",
    },
    {
      id: 3,
      type: "company",
      icon: <FaBuilding className="text-purple-500" />,
      message:
        "XYZ Solutions viewed your profile.",
      time: "Yesterday",
    },
    {
      id: 4,
      type: "rejected",
      icon: <FaTimesCircle className="text-red-500" />,
      message:
        "Your application for UI/UX Designer Intern was not selected.",
      time: "2 days ago",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Header */}
      <div className="bg-white shadow rounded-xl p-6 mb-6 flex items-center gap-4">
        <FaBell className="text-blue-600 text-4xl" />

        <div>
          <h1 className="text-3xl font-bold text-blue-700">
            Notifications
          </h1>

          <p className="text-gray-500">
            Stay updated with your internship activities.
          </p>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-4">

        {notifications.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow rounded-xl p-5 flex justify-between items-center hover:shadow-lg transition"
          >
            <div className="flex items-center gap-4">

              <div className="text-3xl">
                {item.icon}
              </div>

              <div>
                <p className="font-medium text-gray-800">
                  {item.message}
                </p>

                <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                  <FaClock />
                  {item.time}
                </div>
              </div>

            </div>
          </div>
        ))}

      </div>

      {/* Empty State Example */}
      {/* Uncomment if needed */}

      {/*
      <div className="bg-white shadow rounded-xl p-10 text-center mt-6">
        <FaBell className="mx-auto text-gray-400 text-6xl mb-4" />
        <h2 className="text-2xl font-semibold text-gray-600">
          No Notifications Yet
        </h2>
        <p className="text-gray-500 mt-2">
          You'll receive updates about applications and internships here.
        </p>
      </div>
      */}
    </div>
  );
}

export default Notifications;