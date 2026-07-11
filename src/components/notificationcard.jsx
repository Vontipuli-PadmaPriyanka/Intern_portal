import React from "react";
import {
  FaBell,
  FaCheckCircle,
  FaExclamationCircle,
  FaTimesCircle,
  FaBriefcase,
  FaUserGraduate,
  FaBuilding,
  FaClock,
} from "react-icons/fa";

function NotificationCard({
  title,
  message,
  type,
  time,
}) {
  const getIcon = () => {
    switch (type) {
      case "success":
        return (
          <FaCheckCircle className="text-green-600 text-3xl" />
        );

      case "warning":
        return (
          <FaExclamationCircle className="text-yellow-500 text-3xl" />
        );

      case "error":
        return (
          <FaTimesCircle className="text-red-600 text-3xl" />
        );

      case "internship":
        return (
          <FaBriefcase className="text-blue-600 text-3xl" />
        );

      case "student":
        return (
          <FaUserGraduate className="text-purple-600 text-3xl" />
        );

      case "recruiter":
        return (
          <FaBuilding className="text-orange-500 text-3xl" />
        );

      default:
        return (
          <FaBell className="text-blue-500 text-3xl" />
        );
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-5 hover:shadow-xl transition duration-300 border-l-4 border-blue-600">

      <div className="flex items-start gap-4">

        {/* Icon */}
        <div>
          {getIcon()}
        </div>

        {/* Content */}
        <div className="flex-1">

          <h3 className="text-lg font-bold text-gray-800">
            {title}
          </h3>

          <p className="text-gray-600 mt-2">
            {message}
          </p>

          <div className="flex items-center gap-2 mt-4 text-gray-500 text-sm">
            <FaClock />
            {time}
          </div>

        </div>

      </div>

    </div>
  );
}

export default NotificationCard;