const timeline = [
  {
    heading: "B.Tech - Information Technology (3rd Year)",
    detail:
      "PSNA College of Engineering and Technology (PSNACET), Dindigul.",
  },
  {
    heading: "Current Focus",
    detail:
      "Placement preparation, internship readiness, project development, and interview-oriented DSA/fundamentals.",
  },
  {
    heading: "Career Direction",
    detail:
      "Full-Stack Developer to Software Engineer track, with strong interest in practical systems and automation.",
  },
];

export default function Education() {
  return (
    <section id="education" className="container" data-reveal>
      <h2>Education Timeline</h2>
      <div className="card timeline">
        {timeline.map((item) => (
          <article className="node" key={item.heading}>
            <h3>{item.heading}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
