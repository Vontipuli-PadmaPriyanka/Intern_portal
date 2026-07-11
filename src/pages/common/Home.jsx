import { Link } from "react-router-dom";
import {
  FaBriefcase,
  FaUsers,
  FaLaptopCode,
  FaCheckCircle,
} from "react-icons/fa";

function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      <section className="bg-white shadow-md rounded-3xl mx-auto mt-12 max-w-6xl px-8 py-16 md:px-16">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600 font-semibold">
              Internship Portal
            </p>
            <h1 className="mt-6 text-4xl font-bold text-cyan-600 sm:text-5xl">
              Find Your Dream Internship
            </h1>
            <p className="mt-6 text-emerald-600 leading-8">
              Connect with top recruiters, manage applications, and find your next career opportunity in one place.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-4 text-blue font-semibold shadow-lg transition hover:bg-blue-700"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-full border border-blue-600 px-8 py-4 text-blue-600 font-semibold transition hover:bg-blue-50"
              >
                Login
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-blue-50 p-8 shadow-inner">
            <div className="flex flex-col gap-6">
              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4 text-blue-600">
                  <FaBriefcase size={30} />
                  <div>
                    <h2 className="font-semibold">Post internships</h2>
                    <p className="text-sm text-teal-600">Recruiters can publish opportunities instantly.</p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4 text-blue-600">
                  <FaUsers size={30} />
                  <div>
                    <h2 className="font-semibold">Manage applications</h2>
                    <p className="text-sm text-teal-600">Track student submissions in one dashboard.</p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4 text-blue-600">
                  <FaCheckCircle size={30} />
                  <div>
                    <h2 className="font-bold">Secure workflow</h2>
                    <p className="text-sm text-teal-600">Keep student and recruiter data safe and organized.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
