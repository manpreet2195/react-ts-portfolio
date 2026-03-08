import SectionTitle from "../ui/SectionTitle";

export default function Contact() {
  return (
    <section id="contact" className="mt-16">
      <div className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-cyan-500/10 to-violet-500/10 p-8 shadow-xl">
        <SectionTitle subtitle="Contact" title="Let’s work together" />

        <p className="max-w-2xl leading-8 text-slate-300">
          I am open to junior and graduate software developer opportunities in
          frontend and full-stack development.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-slate-900/70 p-5">
            <p className="text-sm text-slate-400">Email</p>

            <a
              href="mailto:mk6202010@gmail.com"
              className="mt-2 font-medium text-blue-400 hover:text-blue-300"
            >
              mk6202010@gmail.com
            </a>
          </div>
          <div className="rounded-2xl bg-slate-900/70 p-5">
                <p className="text-sm text-slate-400">GitHub</p>

                <a
                  href="https://github.com/manpreet2195"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 font-medium text-blue-400 hover:text-blue-300"
                >
                  github.com/manpreet2195
                </a>
              </div>
          <div className="rounded-2xl bg-slate-900/70 p-5">
              <p className="text-sm text-slate-400">LinkedIn</p>

              <a
                href="https://linkedin.com/in/manpreet-kaur-2747282b2/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 font-medium text-blue-400 hover:text-blue-300"
              >
                linkedin.com/in/manpreet-kaur-2747282b2/
              </a>
            </div>
        </div>
      </div>
    </section>
  );
}