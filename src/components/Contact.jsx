const links = [
  {
    label: "Email",
    value: "your-email@example.com",
    href: "mailto:your-email@example.com",
  },
  {
    label: "GitHub",
    value: "github.com/your-username",
    href: "https://github.com/your-username",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/your-linkedin",
    href: "https://linkedin.com/in/your-linkedin",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="container" data-reveal>
      <h2>Contact</h2>
      <p className="section-intro">
        Open to internships, software development opportunities, and technical
        collaborations.
      </p>
      <div className="card contact-box">
        {links.map((link) => (
          <a
            className="contact-item"
            key={link.label}
            href={link.href}
            target={link.label === "Email" ? undefined : "_blank"}
            rel={link.label === "Email" ? undefined : "noopener noreferrer"}
          >
            <strong>{link.label}</strong>
            <span>{link.value}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
