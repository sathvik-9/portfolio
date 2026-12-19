import Heading from "./Heading";
import { profile } from "../data";

export default function Contact() {
  const links = [
    ["Email", profile.email ? "mailto:" + profile.email : ""],
    ["GitHub", profile.github],
    ["LinkedIn", profile.linkedin],
    ["Résumé", profile.resume],
  ].filter((x) => x[1]);
  return (
    <section id="contact" className="shell section">
      <div className="panel p-5 sm:p-8 lg:p-14">
        <Heading number="04" title="Contact" sub="Let's build something." />
        <p className="max-w-xl text-lg text-slate-400">
          I'm open to junior software engineering, Java backend, full-stack and
          AI/ML opportunities.
        </p>
        <p className="mt-4 text-sm text-mint">
          {profile.location} · Open to remote opportunities
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {links.map(([label, url]) => (
            <a key={label} href={url} className="secondary">
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
