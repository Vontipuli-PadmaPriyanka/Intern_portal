import React, { useState } from "react";
import {
  FaBriefcase,
  FaBuilding,
  FaMapMarkerAlt,
  FaRupeeSign,
  FaClock,
  FaFileAlt,
  FaTags,
  FaPlusCircle,
} from "react-icons/fa";

function PostInternship() {
  const [internship, setInternship] = useState({
    title: "",
    company: "",
    location: "",
    stipend: "",
    duration: "",
    skills: "",
    description: "",
  });

  const handleChange = (e) => {
    setInternship({
      ...internship,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const internships =
      JSON.parse(localStorage.getItem("internships")) || [];

    const newInternship = {
      id: Date.now(),
      ...internship,
      applicants: 0,
    };

    internships.push(newInternship);

    localStorage.setItem(
      "internships",
      JSON.stringify(internships)
    );

    alert("Internship Posted Successfully!");

    setInternship({
      title: "",
      company: "",
      location: "",
      stipend: "",
      duration: "",
      skills: "",
      description: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Header */}
      <div className="bg-white shadow rounded-xl p-6 mb-8 flex items-center gap-4">
        <FaBriefcase className="text-blue-600 text-4xl" />

        <div>
          <h1 className="text-3xl font-bold text-blue-700">
            Post Internship
          </h1>

          <p className="text-gray-500">
            Create and publish internship opportunities.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white shadow-lg rounded-xl p-8">

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Internship Title */}
          <div>
            <label className="font-medium mb-2 block">
              Internship Title
            </label>

            <div className="flex items-center border rounded px-3">
              <FaBriefcase className="text-blue-600" />
              <input
                type="text"
                name="title"
                placeholder="Frontend Developer Intern"
                value={internship.title}
                onChange={handleChange}
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Company */}
          <div>
            <label className="font-medium mb-2 block">
              Company Name
            </label>

            <div className="flex items-center border rounded px-3">
              <FaBuilding className="text-green-600" />
              <input
                type="text"
                name="company"
                placeholder="ABC Technologies"
                value={internship.company}
                onChange={handleChange}
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="font-medium mb-2 block">
              Location
            </label>

            <div className="flex items-center border rounded px-3">
              <FaMapMarkerAlt className="text-red-500" />
              <input
                type="text"
                name="location"
                placeholder="Hyderabad / Remote"
                value={internship.location}
                onChange={handleChange}
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Stipend */}
          <div>
            <label className="font-medium mb-2 block">
              Stipend
            </label>

            <div className="flex items-center border rounded px-3">
              <FaRupeeSign className="text-green-600" />
              <input
                type="number"
                name="stipend"
                placeholder="10000"
                value={internship.stipend}
                onChange={handleChange}
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="font-medium mb-2 block">
              Duration
            </label>

            <div className="flex items-center border rounded px-3">
              <FaClock className="text-orange-500" />
              <input
                type="text"
                name="duration"
                placeholder="3 Months"
                value={internship.duration}
                onChange={handleChange}
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Skills */}
          <div>
            <label className="font-medium mb-2 block">
              Required Skills
            </label>

            <div className="flex items-center border rounded px-3">
              <FaTags className="text-purple-600" />
              <input
                type="text"
                name="skills"
                placeholder="React, Node.js, MongoDB"
                value={internship.skills}
                onChange={handleChange}
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="font-medium mb-2 block">
              Job Description
            </label>

            <div className="flex border rounded px-3 pt-3">
              <FaFileAlt className="text-blue-500 mt-1" />
              <textarea
                name="description"
                rows="5"
                placeholder="Enter internship description..."
                value={internship.description}
                onChange={handleChange}
                className="w-full p-2 outline-none resize-none"
                required
              ></textarea>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg flex justify-center items-center gap-2 hover:bg-blue-700 transition"
          >
            <FaPlusCircle />
            Post Internship
          </button>

        </form>

      </div>

    </div>
  );
}

export default PostInternship;