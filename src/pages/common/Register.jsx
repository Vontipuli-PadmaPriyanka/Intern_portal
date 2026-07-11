import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FaUserGraduate,
  FaBuilding,
  FaUser,
  FaUniversity,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    role: "student",
    name: "",
    college: "",
    company: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const isAdminRegistrationBlocked = formData.role === "admin";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.role === "admin") {
      alert("Admin registration is not allowed.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const storageKey =
      formData.role === "student" ? "students" : "recruiters";

    const users = JSON.parse(localStorage.getItem(storageKey)) || [];
    const existingUser = users.find(
      (user) => user.email === formData.email
    );

    if (existingUser) {
      alert("A user with this email already exists.");
      return;
    }

    const newUser = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role,
      college: formData.role === "student" ? formData.college : "",
      company: formData.role === "recruiter" ? formData.company : "",
    };

    users.push(newUser);
    localStorage.setItem(storageKey, JSON.stringify(users));

    alert("Registration successful! Please login.");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Register
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2 font-medium">Select Role</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() =>
                  setFormData({
                    ...formData,
                    role: "student",
                  })
                }
                className={`p-3 rounded-lg border flex flex-col items-center ${
                  formData.role === "student"
                    ? "bg-blue-600 text-white"
                    : "bg-white"
                }`}
              >
                <FaUserGraduate size={25} />
                <span className="mt-1">Student</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setFormData({
                    ...formData,
                    role: "recruiter",
                  })
                }
                className={`p-3 rounded-lg border flex flex-col items-center ${
                  formData.role === "recruiter"
                    ? "bg-green-600 text-white"
                    : "bg-white"
                }`}
              >
                <FaBuilding size={25} />
                <span className="mt-1">Recruiter</span>
              </button>
            </div>

            {isAdminRegistrationBlocked && (
              <p className="mt-2 text-sm text-red-600">
                Admin registration is not allowed.
              </p>
            )}
          </div>

          <div>
            <label className="block mb-1">Full Name</label>
            <div className="flex items-center border rounded px-3">
              <FaUser className="text-gray-500" />
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {formData.role === "student" && (
            <div>
              <label className="block mb-1">College Name</label>
              <div className="flex items-center border rounded px-3">
                <FaUniversity className="text-gray-500" />
                <input
                  type="text"
                  name="college"
                  placeholder="Enter college name"
                  value={formData.college}
                  onChange={handleChange}
                  className="w-full p-3 outline-none"
                  required
                />
              </div>
            </div>
          )}

          {formData.role === "recruiter" && (
            <div>
              <label className="block mb-1">Company Name</label>
              <div className="flex items-center border rounded px-3">
                <FaBuilding className="text-gray-500" />
                <input
                  type="text"
                  name="company"
                  placeholder="Enter company name"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full p-3 outline-none"
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label className="block mb-1">Email</label>
            <div className="flex items-center border rounded px-3">
              <FaEnvelope className="text-gray-500" />
              <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block mb-1">Password</label>
            <div className="flex items-center border rounded px-3">
              <FaLock className="text-gray-500" />
              <input
                type="password"
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block mb-1">Confirm Password</label>
            <div className="flex items-center border rounded px-3">
              <FaLock className="text-gray-500" />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Register
          </button>
        </form>

        <p className="text-center mt-5">
          Already have an account? {" "}
          <Link to="/login" className="text-blue-600 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
