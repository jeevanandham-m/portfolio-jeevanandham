const skills = [
  { name: "HTML / CSS / JavaScript", percent: 85 },
  { name: "PHP (Laravel)", percent: 80 },
  { name: "MySQL", percent: 75 },
  { name: "Java (Core)", percent: 70 },
];

const chips = [
  "n8n Automation",
  "CodeTantra",
  "Git & GitHub",
  "REST APIs",
  "Auth & Authorization",
  "Laravel Lifecycle",
  "Queues & Jobs",
  "Events & Listeners",
  "Caching",
  "Eager / Lazy Loading",
  "Basic DevOps",
];

export default function Skills() {
  return (
    <section id="skills" className="container" data-reveal>
      <h2>Technical Skills</h2>
      <p className="section-intro">
        Core stack and tooling currently used for projects and practice.
      </p>
      <div className="skills-wrap">
        <article className="card">
          {skills.map((skill) => (
            <div className="skill" key={skill.name}>
              <div className="skill-head">
                <span>{skill.name}</span>
                <span>{skill.percent}%</span>
              </div>
              <div className="track">
                <div className="fill" style={{ width: `${skill.percent}%` }} />
              </div>
            </div>
          ))}
        </article>

        <article className="card">
          <h3 className="tools-title">Tools & Knowledge</h3>
          <div className="chips">
            {chips.map((chip) => (
              <span className="chip" key={chip}>
                {chip}
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
