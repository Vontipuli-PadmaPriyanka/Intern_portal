import React from "react";
import {
  FaBriefcase,
  FaBuilding,
  FaMapMarkerAlt,
  FaRupeeSign,
  FaClock,
  FaUsers,
  FaArrowRight,
} from "react-icons/fa";

function InternshipCard({
  title,
  company,
  location,
  stipend,
  duration,
  applicants,
}) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition duration-300 border border-gray-200">

      {/* Title */}
      <div className="flex items-center gap-3 mb-4">
        <FaBriefcase className="text-blue-600 text-2xl" />
        <h2 className="text-xl font-bold text-gray-800">
          {title}
        </h2>
      </div>

      {/* Company */}
      <div className="flex items-center gap-2 text-gray-600 mb-3">
        <FaBuilding className="text-green-600" />
        <span>{company}</span>
      </div>

      {/* Location */}
      <div className="flex items-center gap-2 text-gray-600 mb-3">
        <FaMapMarkerAlt className="text-red-500" />
        <span>{location}</span>
      </div>

      {/* Stipend */}
      <div className="flex items-center gap-2 text-gray-600 mb-3">
        <FaRupeeSign className="text-green-500" />
        <span>₹{stipend}/month</span>
      </div>

      {/* Duration */}
      <div className="flex items-center gap-2 text-gray-600 mb-3">
        <FaClock className="text-orange-500" />
        <span>{duration}</span>
      </div>

      {/* Applicants */}
      <div className="flex items-center gap-2 text-gray-600 mb-5">
        <FaUsers className="text-purple-500" />
        <span>{applicants} Applicants</span>
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Apply Now
        </button>

        <button className="px-4 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center">
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
}

export default InternshipCard;