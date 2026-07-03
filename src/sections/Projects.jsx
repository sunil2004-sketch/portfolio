function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-slate-800 text-white flex items-center"
    >
      <div className="max-w-6xl mx-auto px-8 w-full">

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          My Projects
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Project 1 */}
          <div className="bg-slate-900 p-6 rounded-xl shadow-lg border border-slate-700">
            
            <h3 className="text-2xl font-bold text-blue-400">
              Secure Military Message System
            </h3>

            <p className="text-gray-300 mt-4">
              A secure communication system developed during the VIT Vellore Hackathon.
              Focused on encrypted message forwarding and secure data transmission.
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="bg-blue-600 px-3 py-1 rounded-full text-sm">Java</span>
              <span className="bg-blue-600 px-3 py-1 rounded-full text-sm">Security</span>
              <span className="bg-blue-600 px-3 py-1 rounded-full text-sm">Team Project</span>
            </div>

            {/* Button */}
            <div className="mt-6">
              <a
                href="https://github.com/"
                target="_blank"
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg inline-block"
              >
                View Code
              </a>
            </div>
          </div>

          {/* Project 2 */}
          <div className="bg-slate-900 p-6 rounded-xl shadow-lg border border-slate-700">
            
            <h3 className="text-2xl font-bold text-blue-400">
              Hackathon Finalist Project
            </h3>

            <p className="text-gray-300 mt-4">
              Selected among Top 50 teams in a National-Level Hackathon with 300+ teams.
              Built a scalable solution under time constraints.
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="bg-blue-600 px-3 py-1 rounded-full text-sm">React</span>
              <span className="bg-blue-600 px-3 py-1 rounded-full text-sm">Problem Solving</span>
              <span className="bg-blue-600 px-3 py-1 rounded-full text-sm">Team Work</span>
            </div>

            {/* Button */}
            <div className="mt-6">
              <a
                href="https://github.com/"
                target="_blank"
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg inline-block"
              >
                View Code
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Projects;