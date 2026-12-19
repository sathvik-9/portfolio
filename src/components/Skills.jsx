import Heading from "./Heading";
import { skills } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="shell section">
      <Heading number="02" title="Skills" sub="Technologies I work with." />
      <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr]">
        <p className="text-lg leading-loose text-slate-400">
          I have a strong foundation in computer science principles and hands-on
          experience with various programming languages and frameworks.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {Object.entries(skills).map(([category, items]) => (
            <div className="panel p-5" key={category}>
              <p className="text-2xl font-bold text-mint">{category}</p>
              <p className="mt-2 text-sm text-slate-400">{items.join(", ")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
