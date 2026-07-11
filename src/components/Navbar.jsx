import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import {
  FaGraduationCap,
  FaHome,
  FaInfoCircle,
  FaPhoneAlt,
  FaBriefcase,
  FaSignInAlt,
  FaUserPlus,
  FaSignOutAlt,
  FaUserCircle,
} from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();

  let currentUser = null;

  try {
    currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  } catch {
    currentUser = null;
  }

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out of your account.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Cancel",
      reverseButtons: true,
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("currentUser");
        localStorage.removeItem("userRole");

        Swal.fire({
          title: "Logged Out!",
          text: "You have been logged out successfully.",
          icon: "success",
          confirmButtonColor: "#2563eb",
          timer: 1500,
          showConfirmButton: false,
        }).then(() => {
          navigate("/login", { replace: true });
        });
      }
    });
  };

  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">

      {/* Logo */}
      <Link
        to="/"
        className="flex items-center gap-3"
      >
        <FaGraduationCap className="text-3xl text-blue-600" />

        <h1 className="text-2xl font-bold text-blue-600">
          InternPortal
        </h1>
      </Link>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-6">

        <Link
          to="/"
          className="flex items-center gap-2 hover:text-blue-600"
        >
          <FaHome />
          Home
        </Link>

        <Link
          to="/internships"
          className="flex items-center gap-2 hover:text-blue-600"
        >
          <FaBriefcase />
          Internships
        </Link>

        <Link
          to="/about"
          className="flex items-center gap-2 hover:text-blue-600"
        >
          <FaInfoCircle />
          About
        </Link>

        <Link
          to="/contact"
          className="flex items-center gap-2 hover:text-blue-600"
        >
          <FaPhoneAlt />
          Contact
        </Link>

      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">

        {currentUser ? (
          <>
            <div className="flex items-center gap-2 text-blue-600 font-semibold">
              <FaUserCircle className="text-2xl" />
              {currentUser?.name || currentUser?.company || currentUser?.email || "User"}
            </div>

            <button
            onClick={handleLogout}
  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
>
             
              <FaSignOutAlt />
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
            >
              <FaSignInAlt />
              Login
            </Link>

            <Link
              to="/register"
              className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-50"
            >
              <FaUserPlus />
              Register
            </Link>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;