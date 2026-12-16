import { RevealSection } from "../components/ScrollReveal";
import { languages, leadership, skills, softSkills } from "../data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <RevealSection>
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-accent text-sm tracking-[0.2em] uppercase">06</span>
            <div className="h-px w-12 bg-accent/60" />
          </div>
          <h2 className="font-display text-5xl lg:text-6xl font-bold text-cream mb-3">
            Skills <span className="italic text-cream/40">& Strengths</span>
          </h2>
          <div className="section-line" />
        </RevealSection>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, i) => (
            <RevealSection
              key={group.category}
              delay={i * 100}
              className={group.primary ? "md:col-span-2" : ""}
            >
              <div
                className={`border bg-card p-6 h-full group transition-all duration-500 ${
                  group.primary
                    ? "border-accent/40 hover:border-accent/70"
                    : "border-white/10 hover:border-accent/30"
                }`}
              >
                {/* Icon + Category */}
                <div className="flex flex-wrap items-center gap-3 mb-5 pb-4 border-b border-white/10">
                  <span className="font-mono text-lg text-accent">{group.icon}</span>
                  <h3 className="font-body font-semibold text-cream text-sm tracking-wide">
                    {group.category}
                  </h3>
                  {group.primary && (
                    <span className="font-mono text-[10px] text-accent tracking-widest uppercase border border-accent/30 px-2 py-1">
                      Primary
                    </span>
                  )}
                </div>

                {/* Skill Items */}
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className={`font-body text-sm px-3 py-1.5 border transition-colors duration-300 ${
                        group.primary
                          ? "text-cream/80 border-accent/25 hover:border-accent/60"
                          : "text-cream/70 border-white/10 hover:border-accent/40"
                      }`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealSection>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <RevealSection delay={300}>
            <div className="border border-white/10 bg-card p-6 h-full">
              <h3 className="font-body font-semibold text-cream text-sm tracking-wide mb-5 pb-4 border-b border-white/10">
                Languages
              </h3>
              <div className="space-y-3">
                {languages.map((language) => (
                  <div key={language.name} className="flex items-center justify-between gap-4">
                    <span className="text-cream/70 text-sm">{language.name}</span>
                    <span className="font-mono text-xs text-accent">{language.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>

          <RevealSection delay={400}>
            <div className="border border-white/10 bg-card p-6 h-full">
              <h3 className="font-body font-semibold text-cream text-sm tracking-wide mb-5 pb-4 border-b border-white/10">
                Soft Skills
              </h3>
              <ul className="space-y-3">
                {softSkills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-cream/70 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full border border-accent" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </RevealSection>
        </div>

        {leadership.map((item) => (
          <RevealSection key={item.organization} delay={500}>
            <div className="mt-6 border border-accent/30 bg-card p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-cream">
                  {item.role} — {item.organization}
                </h3>
                <span className="font-mono text-xs text-accent">{item.period}</span>
              </div>
              <p className="font-body text-sm text-cream/60 mt-3">{item.description}</p>
            </div>
          </RevealSection>
        ))}
      </div>
    </section>
  );
}
