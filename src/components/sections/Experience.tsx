import SectionTitle from "../ui/SectionTitle";
import { experience } from "../../data/portfolioData";

export default function Experience() {
  return (
    <section className="mt-16">
      <SectionTitle subtitle="Experience" title="Education & Experience" />

      <div className="grid gap-6">
        {experience.map((item) => (
          <div
            key={item.role}
            className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-lg"
          >
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <h3 className="text-xl font-semibold">{item.role}</h3>
              <span className="text-sm text-cyan-300">{item.period}</span>
            </div>
            <p className="mt-4 leading-7 text-slate-300">{item.details}</p>
          </div>
        ))}
      </div>
    </section>
  );
}