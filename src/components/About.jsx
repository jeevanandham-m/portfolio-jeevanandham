export default function About() {
  return (
    <section id="about" className="container" data-reveal>
      <h2>About Me</h2>
      <p className="section-intro">
        I combine technical learning with consistent personal discipline. My goal is
        to become a reliable software engineer who can build scalable, practical
        products with clean code and strong fundamentals.
      </p>
      <div className="about-grid">
        <article className="card">
          <p>
            I am actively preparing for placements and internships with a focus on
            full-stack development using Laravel and JavaScript. I value clarity,
            consistency, and solving problems with a product mindset. Alongside
            technical growth, I continuously improve communication and interview
            readiness.
          </p>
        </article>
        <aside className="card meta">
          <div className="meta-row">
            <strong>Age</strong>
            <span>20</span>
          </div>
          <div className="meta-row">
            <strong>Degree</strong>
            <span>B.Tech - IT (3rd Year)</span>
          </div>
          <div className="meta-row">
            <strong>College</strong>
            <span>PSNACET, Dindigul</span>
          </div>
          <div className="meta-row">
            <strong>Career Goal</strong>
            <span>Software Engineer</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
