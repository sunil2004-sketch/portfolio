function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-slate-800 text-white flex items-center"
    >
      <div className="max-w-6xl mx-auto px-8">

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          About Me
        </h2>

        {/* Content Box */}
        <div className="bg-slate-900 p-8 md:p-12 rounded-2xl shadow-lg">

          <p className="text-lg text-gray-300 leading-relaxed">
            I am <span className="text-blue-400 font-semibold">Sanjamala Sunil</span>, a
            passionate Full Stack Developer and Computer Science student specializing in
            Artificial Intelligence and Machine Learning.
          </p>

          <p className="text-lg text-gray-300 leading-relaxed mt-6">
            I enjoy building web applications using modern technologies like
            React, JavaScript, HTML, CSS, and Java. I focus on writing clean,
            efficient, and scalable code.
          </p>

          <p className="text-lg text-gray-300 leading-relaxed mt-6">
            I have participated in hackathons, worked on real-world projects,
            and actively lead technical communities like IEEE CIS, NSS, and Coding Club.
          </p>

          {/* Highlight Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

            <div className="bg-slate-800 p-6 rounded-xl text-center">
              <h3 className="text-xl font-bold text-blue-400">Development</h3>
              <p className="text-gray-300 mt-2">Full Stack Web Apps</p>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl text-center">
              <h3 className="text-xl font-bold text-blue-400">Problem Solving</h3>
              <p className="text-gray-300 mt-2">DSA & Logical Thinking</p>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl text-center">
              <h3 className="text-xl font-bold text-blue-400">Leadership</h3>
              <p className="text-gray-300 mt-2">IEEE, NSS, Coding Club</p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;