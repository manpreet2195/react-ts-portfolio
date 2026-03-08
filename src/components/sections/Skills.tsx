import SkillBadge from "../ui/SkillBadge";
import SectionTitle from "../ui/SectionTitle";
import { skills } from "../../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="mt-16">
      <SectionTitle subtitle="Skills" title="Technologies I work with" />

      <div className="flex flex-wrap gap-4">
        {skills.map((skill) => (
          <SkillBadge key={skill} skill={skill} />
        ))}
      </div>
    </section>
  );
}