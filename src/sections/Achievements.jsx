function Achievements() {
  return (
    <section
      id="achievements"
      className="min-h-screen bg-slate-900 text-white flex items-center"
    >
      <div className="max-w-6xl mx-auto px-8 w-full">

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Achievements
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Hackathon Runner-Up */}
          <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
            <h3 className="text-2xl font-bold text-blue-400">
              🏆 Runner-Up – VIT Vellore Hackathon
            </h3>
            <p className="text-gray-300 mt-4">
              Developed a secure military message forwarding system.
              Competed with multiple teams and secured runner-up position.
            </p>
          </div>

          {/* Top 50 */}
          <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
            <h3 className="text-2xl font-bold text-blue-400">
              🚀 Top 50 Teams – National Hackathon
            </h3>
            <p className="text-gray-300 mt-4">
              Selected among 300+ teams and reached final round in a national-level competition.
            </p>
          </div>

          {/* Top 5 */}
          <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
            <h3 className="text-2xl font-bold text-blue-400">
              ⭐ Top 5 – University Level Selection
            </h3>
            <p className="text-gray-300 mt-4">
              Ranked among top 5 teams in Mohan Babu University internal hackathon selection.
            </p>
          </div>

          {/* Academic */}
          <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
            <h3 className="text-2xl font-bold text-blue-400">
              🎓 Academic Excellence
            </h3>
            <p className="text-gray-300 mt-4">
              Maintained a strong academic record with CGPA of 9.02 in B.Tech (AI & ML).
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Achievements;