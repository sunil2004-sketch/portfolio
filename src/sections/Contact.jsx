function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-slate-800 text-white flex items-center"
    >
      <div className="max-w-5xl mx-auto px-8 w-full">

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Contact Me
        </h2>

        {/* Card */}
        <div className="bg-slate-900 p-8 md:p-12 rounded-2xl shadow-lg text-center">

          <p className="text-lg text-gray-300">
            Have a project idea or internship opportunity? Feel free to connect with me.
          </p>

          {/* Contact Info */}
          <div className="mt-8 space-y-4 text-lg">

            <p>
              📧 Email:{" "}
              <a
                href="mailto:sanjamalasunil18@gmail.com"
                className="text-blue-400 hover:underline"
              >
                sanjamalasunil18@gmail.com
              </a>
            </p>

            <p>
              📱 Phone:{" "}
              <span className="text-blue-400">
                +91 6300668313
              </span>
            </p>

          </div>

          {/* Social Links */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">

            <a
              href="https://github.com/"
              target="_blank"
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              className="border border-blue-500 hover:bg-blue-500 px-6 py-3 rounded-lg transition"
            >
              LinkedIn
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;