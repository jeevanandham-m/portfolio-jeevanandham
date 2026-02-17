export default function Hero() {
  return (
    <section className="hero container" id="home">
      <article className="hero-card" data-reveal>
        <p className="eyebrow">Placement-Ready Portfolio</p>
        <h1>
          Jeevanandam
          <br />
          <span className="accent">Aspiring Full-Stack Developer</span>
        </h1>
        <p className="lead">
          I am a 3rd year B.Tech Information Technology student at PSNA College of
          Engineering and Technology (PSNACET), Dindigul. I am focused on building
          practical web applications, workflow automation solutions, and preparing
          consistently for software internships and placement opportunities.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">
            View Projects
          </a>
          <a className="btn btn-secondary" href="#contact">
            Contact Me
          </a>
        </div>
        <div className="stats">
          <div className="stat">
            <strong>3+</strong>
            <span>Hands-on Projects</span>
          </div>
          <div className="stat">
            <strong>6-8 km</strong>
            <span>Daily Running Discipline</span>
          </div>
          <div className="stat">
            <strong>4:30 AM</strong>
            <span>Early Routine Start</span>
          </div>
        </div>
      </article>
    </section>
  );
}
