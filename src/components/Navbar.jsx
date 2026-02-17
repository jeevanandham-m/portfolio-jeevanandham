export default function Navbar({ onToggleTheme }) {
  return (
    <header>
      <div className="container nav-wrap">
        <div className="brand">Jeevanandam.dev</div>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#discipline">Discipline</a>
          <a href="#contact">Contact</a>
          <button
            className="toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle dark and light mode"
          >
            Mode
          </button>
        </nav>
      </div>
    </header>
  );
}
