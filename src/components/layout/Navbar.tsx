export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <div>
          <p className="text-lg font-semibold text-cyan-300">Manpreet Kaur</p>
          <p className="text-sm text-slate-400">Software Developer</p>
        </div>

        <div className="hidden gap-6 text-sm text-slate-300 md:flex">
          <a href="#skills" className="hover:text-white">Skills</a>
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </div>
    </nav>
  );
}