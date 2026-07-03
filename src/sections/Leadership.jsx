function Leadership() {
  return (
    <section
      id="leadership"
      className="min-h-screen bg-slate-900 text-white flex items-center"
    >
      <div className="max-w-6xl mx-auto px-8 w-full">

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Leadership Experience
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* IEEE CIS */}
          <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-blue-400">
              Chairperson – IEEE CIS
            </h3>
            <p className="text-gray-300 mt-4">
              Led and organized technical events, workshops, and student activities.
              Managed coordination between members and improved participation in events.
            </p>
          </div>

          {/* NSS */}
          <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-blue-400">
              Coordinator – NSS
            </h3>
            <p className="text-gray-300 mt-4">
              Coordinated social service activities and campus programs.
              Contributed to community development initiatives.
            </p>
          </div>

          {/* Coding Club */}
          <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-blue-400">
              Coordinator – Coding Club
            </h3>
            <p className="text-gray-300 mt-4">
              Organized coding sessions, hackathons, and technical learning events
              for students to improve programming skills.
            </p>
          </div>

          {/* CR */}
          <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-blue-400">
              Class Representative
            </h3>
            <p className="text-gray-300 mt-4">
              Acted as a communication bridge between faculty and students.
              Managed academic coordination and class responsibilities.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Leadership;