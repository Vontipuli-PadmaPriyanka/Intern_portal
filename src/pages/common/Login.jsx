import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";

import {
  FaUserGraduate,
  FaBuilding,
  FaUserShield,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    role: "student",
    email: "",
    password: "",
  });
   const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    let storageKey = "";

    if (formData.role === "student") {
      storageKey = "student";
    } else if (formData.role === "recruiter") {
      storageKey = "recruiter";
    } else {
      storageKey = "admin";
    }

    let users = JSON.parse(localStorage.getItem(storageKey)) || [];

    if (formData.role === "admin") {
      const adminSeed = {
        id: 1,
        email: "admin@internportal.com",
        password: "Admin@2026",
      };

      if (!Array.isArray(users) || users.length === 0) {
        users = [adminSeed];
        localStorage.setItem(storageKey, JSON.stringify(users));
      } else if (
        !users.some(
          (user) => user.email === adminSeed.email
        )
      ) {
        users = [...users, adminSeed];
        localStorage.setItem(storageKey, JSON.stringify(users));
      }
    }

    const user = users.find(
      (u) =>
        u.email === formData.email &&
        u.password === formData.password
    );

    if (!user) {
      Swal.fire({
        title: "Login Failed",
        text: "Invalid Email or Password",
        icon: "error",
        confirmButtonColor: "#dc2626",
      });
      return;
    }

    const loggedInUser = {
      ...user,
      role: formData.role,
    };

    localStorage.setItem(
      "currentUser",
      JSON.stringify(loggedInUser)
    );

    localStorage.setItem(
      "userRole",
      formData.role
    );

    Swal.fire({
      title: "Welcome!",
      text: "Login Successful!",
      icon: "success",
      confirmButtonColor: "#7c3aed",
    });

    if (formData.role === "student") {
      navigate("/student/dashboard");
    } else if (formData.role === "recruiter") {
      navigate("/recruiter/dashboard");
    } else {
      navigate("/admin/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Login
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">

          {/* Role Selection */}
          <div>
            <label className="block mb-2 font-medium">
              Select Role
            </label>

            <div className="grid grid-cols-3 gap-3">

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

              <button
                type="button"
                onClick={() =>
                  setFormData({
                    ...formData,
                    role: "admin",
                  })
                }
                className={`p-3 rounded-lg border flex flex-col items-center ${
                  formData.role === "admin"
                    ? "bg-red-600 text-white"
                    : "bg-white"
                }`}
              >
                <FaUserShield size={25} />
                <span className="mt-1">Admin</span>
              </button>

            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 font-medium">
              Email
            </label>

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

          {/* Password */}
          <div>
            <label className="block mb-2 font-medium">
              Password
            </label>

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

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
          >
            Login
          </button>

        </form>

        <p className="text-center mt-5">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-semibold"
          >
            Register
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Login;