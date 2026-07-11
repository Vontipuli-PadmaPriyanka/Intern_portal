function Notifications() {
  return (
    <main className="min-h-screen bg-gray-100 py-16">
      <div className="max-w-5xl mx-auto px-6">
        <section className="bg-white rounded-3xl shadow-lg p-10">
          <h1 className="text-4xl font-bold text-red-700">Admin Notifications</h1>
          <p className="mt-4 text-gray-600">
            Review the latest platform alerts and take action from the admin dashboard.
          </p>

          <div className="mt-10 space-y-4">
            {[
              {
                title: "New recruiter verification needed",
                description: "A recruiter account has submitted new documents for verification.",
                time: "10 minutes ago",
              },
              {
                title: "Internship reported",
                description: "A student marked an internship posting for review.",
                time: "1 hour ago",
              },
              {
                title: "User registration spike",
                description: "A surge of new student signups was detected today.",
                time: "2 hours ago",
              },
            ].map((item, index) => (
              <div key={index} className="rounded-3xl border p-6">
                <h2 className="text-xl font-semibold text-slate-900">{item.title}</h2>
                <p className="mt-2 text-gray-600">{item.description}</p>
                <p className="mt-3 text-sm text-gray-500">{item.time}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Notifications;
