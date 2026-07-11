function About() {
  return (
    <main className="min-h-screen bg-gray-100 py-16">
      <div className="max-w-5xl mx-auto px-6">
        <section className="bg-white rounded-3xl shadow-lg p-10">
          <h1 className="text-4xl font-bold text-slate-900">About InternPortal</h1>
          <p className="mt-6 text-gray-600 leading-8">
            InternPortal is a modern internship management platform connecting students, recruiters, and administrators in one secure portal. Students can discover internships, manage applications, and receive notifications while recruiters can post opportunities and track applicants.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border p-6">
              <h2 className="text-xl font-semibold">For Students</h2>
              <p className="mt-3 text-gray-600">Search internships, submit applications, and manage your profile all from one dashboard.</p>
            </div>
            <div className="rounded-3xl border p-6">
              <h2 className="text-xl font-semibold">For Recruiters</h2>
              <p className="mt-3 text-gray-600">Publish internship listings, review applicants, and monitor your active roles.</p>
            </div>
            <div className="rounded-3xl border p-6">
              <h2 className="text-xl font-semibold">For Admins</h2>
              <p className="mt-3 text-gray-600">Manage users, internships, and platform activity with a secure administrator dashboard.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default About;
