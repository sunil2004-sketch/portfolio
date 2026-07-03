function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-900 text-white z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">

        <h1 className="text-xl font-bold text-blue-400">
          Portfolio
        </h1>

        <div className="hidden md:flex gap-6 text-gray-300">
          <a href="#home" className="hover:text-blue-400">Home</a>
          <a href="#about" className="hover:text-blue-400">About</a>
          <a href="#skills" className="hover:text-blue-400">Skills</a>
          <a href="#projects" className="hover:text-blue-400">Projects</a>
          <a href="#leadership" className="hover:text-blue-400">Leadership</a>
          <a href="#education" className="hover:text-blue-400">Education</a>
          <a href="#achievements" className="hover:text-blue-400">Achievements</a>
          <a href="#contact" className="hover:text-blue-400">Contact</a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;