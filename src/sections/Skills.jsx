function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen bg-slate-900 text-white flex items-center"
    >
      <div className="max-w-6xl mx-auto px-8 w-full">

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          My Skills
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Programming */}
          <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-blue-400 mb-4">
              Programming
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>Java</li>
              <li>JavaScript</li>
            </ul>
          </div>

          {/* Frontend */}
          <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-blue-400 mb-4">
              Frontend
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>HTML</li>
              <li>CSS</li>
              <li>React</li>
              <li>Tailwind CSS</li>
            </ul>
          </div>

          {/* Database */}
          <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-blue-400 mb-4">
              Database
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>MySQL</li>
            </ul>
          </div>

          {/* Tools */}
          <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-blue-400 mb-4">
              Tools
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>Git</li>
              <li>GitHub</li>
              <li>VS Code</li>
            </ul>
          </div>

          {/* Core Concepts */}
          <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-blue-400 mb-4">
              Core Concepts
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>Object-Oriented Programming</li>
              <li>DBMS</li>
              <li>Problem Solving</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;