import React from "react";
import {
  FaUserGraduate,
  FaBuilding,
  FaBriefcase,
  FaClipboardCheck,
  FaBell,
  FaChartLine,
} from "react-icons/fa";

function StatsCard({
  title,
  value,
  type,
}) {
  const getIcon = () => {
    switch (type) {
      case "students":
        return (
          <FaUserGraduate className="text-blue-600 text-4xl" />
        );

      case "recruiters":
        return (
          <FaBuilding className="text-green-600 text-4xl" />
        );

      case "internships":
        return (
          <FaBriefcase className="text-purple-600 text-4xl" />
        );

      case "applications":
        return (
          <FaClipboardCheck className="text-orange-500 text-4xl" />
        );

      case "notifications":
        return (
          <FaBell className="text-red-500 text-4xl" />
        );

      default:
        return (
          <FaChartLine className="text-indigo-600 text-4xl" />
        );
    }
  };

  const getBorder = () => {
    switch (type) {
      case "students":
        return "border-blue-500";

      case "recruiters":
        return "border-green-500";

      case "internships":
        return "border-purple-500";

      case "applications":
        return "border-orange-500";

      case "notifications":
        return "border-red-500";

      default:
        return "border-indigo-500";
    }
  };

  return (
    <div
      className={`bg-white shadow-lg rounded-xl p-6 border-l-4 ${getBorder()} hover:shadow-2xl transition duration-300`}
    >
      <div className="flex justify-between items-center">

        <div>
          <h3 className="text-gray-500 text-lg">
            {title}
          </h3>

          <h1 className="text-4xl font-bold mt-2">
            {value}
          </h1>
        </div>

        {getIcon()}

      </div>
    </div>
  );
}

export default StatsCard;