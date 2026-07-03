function Education() {
  return (
    <section
      id="education"
      className="min-h-screen bg-slate-800 text-white flex items-center"
    >
      <div className="max-w-5xl mx-auto px-8 w-full">

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Education
        </h2>

        {/* Timeline Container */}
        <div className="space-y-8">

          {/* B.Tech */}
          <div className="bg-slate-900 p-6 rounded-xl shadow-lg border-l-4 border-blue-500">
            <h3 className="text-2xl font-bold text-blue-400">
              Bachelor of Technology (B.Tech)
            </h3>
            <p className="text-gray-300 mt-2">
              Computer Science Engineering (AI & ML)
            </p>
            <p className="text-gray-400 mt-1">
              Mohan Babu University • 2023 - 2027
            </p>
            <p className="text-gray-300 mt-2">
              CGPA: <span className="text-blue-400 font-semibold">9.02</span>
            </p>
          </div>

          {/* Diploma */}
          <div className="bg-slate-900 p-6 rounded-xl shadow-lg border-l-4 border-blue-500">
            <h3 className="text-2xl font-bold text-blue-400">
              Diploma
            </h3>
            <p className="text-gray-300 mt-2">
              Engineering Diploma
            </p>
            <p className="text-gray-300 mt-2">
              Percentage: <span className="text-blue-400 font-semibold">86.6%</span>
            </p>
          </div>

          {/* SSC */}
          <div className="bg-slate-900 p-6 rounded-xl shadow-lg border-l-4 border-blue-500">
            <h3 className="text-2xl font-bold text-blue-400">
              Secondary School Certificate (SSC)
            </h3>
            <p className="text-gray-300 mt-2">
              Percentage: <span className="text-blue-400 font-semibold">98%</span>
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Education;