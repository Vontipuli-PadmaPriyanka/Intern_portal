import React from "react";
import { Link } from "react-router-dom";
import {
  FaGraduationCap,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-gray-900 text-white mt-10">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-8">

        {/* Logo Section */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <FaGraduationCap className="text-blue-500 text-3xl" />

            <h2 className="text-2xl font-bold">
              InternPortal
            </h2>
          </div>

          <p className="text-gray-400">
            Connecting students with recruiters and
            providing internship opportunities for career growth.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2 text-gray-400">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>

            <li>
              <Link to="/about" className="hover:text-white">
                About
              </Link>
            </li>

            <li>
              <Link to="/internships" className="hover:text-white">
                Internships
              </Link>
            </li>

            <li>
              <Link to="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Contact Us
          </h3>

          <div className="space-y-3 text-gray-400">

            <p className="flex items-center gap-2">
              <FaEnvelope />
              support@internportal.com
            </p>

            <p className="flex items-center gap-2">
              <FaPhone />
              +91 9876543210
            </p>

            <p className="flex items-center gap-2">
              <FaMapMarkerAlt />
              Hyderabad, India
            </p>

          </div>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Follow Us
          </h3>

          <div className="flex gap-4 text-2xl">

            <a
              href="#"
              className="hover:text-blue-500"
            >
              <FaFacebook />
            </a>

            <a
              href="#"
              className="hover:text-pink-500"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              className="hover:text-blue-400"
            >
              <FaTwitter />
            </a>

            <a
              href="#"
              className="hover:text-blue-600"
            >
              <FaLinkedin />
            </a>

          </div>

          <button
            onClick={scrollToTop}
            className="mt-6 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded flex items-center gap-2"
          >
            <FaArrowUp />
            Back to Top
          </button>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 text-center py-4 text-gray-400">
        © 2026 Internship Management Portal. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;