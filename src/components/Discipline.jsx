const habits = [
  {
    title: "Daily Running",
    detail: "Runs 6-8 km daily to maintain physical and mental endurance.",
  },
  {
    title: "Early Routine",
    detail: "Starts the day at 4:30 AM for focused learning and productivity.",
  },
  {
    title: "Soft Skills",
    detail:
      "Communication practice, interview readiness, and structured self-improvement.",
  },
  {
    title: "Mindset",
    detail: "Problem-solving, self-learning, and steady execution under deadlines.",
  },
];

export default function Discipline() {
  return (
    <section id="discipline" className="container" data-reveal>
      <h2>Discipline & Lifestyle</h2>
      <p className="section-intro">
        Consistency is a core part of my engineering mindset and long-term growth.
      </p>
      <div className="discipline">
        {habits.map((habit) => (
          <article className="card routine" key={habit.title}>
            <strong>{habit.title}</strong>
            <span>{habit.detail}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
