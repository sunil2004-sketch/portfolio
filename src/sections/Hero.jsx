function Hero() {
  return (
    <section id="home" className="min-h-screen pt-24 bg-slate-900 text-white flex items-center px-6">

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between w-full">

        <div>
          <h2 className="text-blue-400 text-xl">Hello, I'm</h2>

          <h1 className="text-5xl font-bold mt-2">
            Sanjamala <span className="text-blue-500">Sunil</span>
          </h1>

          <p className="mt-4 text-gray-300">
            Full Stack Developer • React • Java • AI/ML Student
          </p>

          <div className="mt-6 flex gap-4">
            <a href="#projects" className="bg-blue-600 px-4 py-2 rounded">
              Projects
            </a>

            <a href="#contact" className="border px-4 py-2 rounded">
              Contact
            </a>
          </div>
        </div>

        <div className="text-7xl mt-10 md:mt-0">
          👨‍💻
        </div>

      </div>
    </section>
  );
}

export default Hero;