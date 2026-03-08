export default function Hero() {
  return (
    <header className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <div className="mb-4 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-200">
              Available for Junior / Graduate Developer Roles
            </div>

            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Hi, I’m Manpreet Kaur
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 md:text-lg">
              A React and TypeScript developer based in Sydney, building
              responsive and user-friendly web applications.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-900/80 p-5">
                <p className="text-sm text-slate-400">Core Stack</p>
                <p className="mt-2 text-xl font-semibold">
                  React, TypeScript, Node.js
                </p>
              </div>
              <div className="rounded-2xl bg-slate-900/80 p-5">
                <p className="text-sm text-slate-400">Location</p>
                <p className="mt-2 text-xl font-semibold">Sydney, Australia</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}