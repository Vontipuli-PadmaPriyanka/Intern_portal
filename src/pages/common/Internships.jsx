import { Link } from "react-router-dom";
import { FaBriefcase, FaArrowRight } from "react-icons/fa";

function Internships() {
  return (
    <main className="min-h-screen bg-gray-100 py-16">
      <div className="max-w-5xl mx-auto px-6">
        <section className="bg-white rounded-3xl shadow-lg p-10">
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-blue-600 font-semibold">
                Internship opportunities
              </p>
              <h1 className="mt-4 text-4xl font-bold text-slate-900">
                Browse all available internships
              </h1>
              <p className="mt-4 text-gray-600 leading-8">
                Explore roles from top recruiters, filter by skill, location, or stipend, and apply quickly using your student dashboard.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  title: "Frontend Developer Intern",
                  company: "ABC Technologies",
                  stipend: "₹12,000/month",
                },
                {
                  title: "UI/UX Design Intern",
                  company: "Creative Labs",
                  stipend: "₹10,000/month",
                },
                {
                  title: "Data Science Intern",
                  company: "Insight Analytics",
                  stipend: "₹15,000/month",
                },
                {
                  title: "Backend Developer Intern",
                  company: "ScaleSoft",
                  stipend: "₹14,000/month",
                },
              ].map((job, index) => (
                <article key={index} className="border rounded-3xl p-6 hover:shadow-xl transition">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-slate-900">{job.title}</h2>
                    <span className="text-sm text-blue-600">{job.stipend}</span>
                  </div>
                  <p className="text-gray-600 mb-6">{job.company}</p>
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:underline"
                  >
                    Apply Now <FaArrowRight />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Internships;
