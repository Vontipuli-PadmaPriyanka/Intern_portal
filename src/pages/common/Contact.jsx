function Contact() {
  return (
    <main className="min-h-screen bg-gray-100 py-16">
      <div className="max-w-5xl mx-auto px-6">
        <section className="bg-white rounded-3xl shadow-lg p-10">
          <h1 className="text-4xl font-bold text-slate-900">Contact Us</h1>
          <p className="mt-6 text-gray-600 leading-8">
            Have questions or need help getting started? Reach out and our team will help you with your internship journey.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border p-6">
              <h2 className="text-xl font-semibold mb-4">Support</h2>
              <p className="text-gray-600">support@internportal.com</p>
              <p className="text-gray-600 mt-2">+91 98765 43210</p>
            </div>

            <div className="rounded-3xl border p-6">
              <h2 className="text-xl font-semibold mb-4">Office</h2>
              <p className="text-gray-600">Hyderabad, India</p>
              <p className="text-gray-600 mt-2">Open Monday to Friday, 9:00 AM to 6:00 PM</p>
            </div>
          </div>

          <div className="mt-10 rounded-3xl border p-6 bg-gray-50">
            <h2 className="text-2xl font-semibold mb-4">Send a message</h2>
            <form className="grid gap-4">
              <input type="text" placeholder="Your name" className="w-full rounded-3xl border px-4 py-3" />
              <input type="email" placeholder="Your email" className="w-full rounded-3xl border px-4 py-3" />
              <textarea placeholder="Your message" className="w-full rounded-3xl border px-4 py-3 min-h-[140px]" />
              <button type="button" className="inline-flex items-center justify-center rounded-3xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700">
                Send Message
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Contact;
