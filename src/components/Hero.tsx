import "./Hero.css";

const profile = {
  name: "Owoeye Bobatife",
  role: "Frontend Developer",
  pitch: "I build scalable admin applications and micro-frontends with React, Vue, TypeScript and modern frontend architecture.",
  photo: "/me.png",
  email: "owoeyeboba@gmail.com",
  github: "https://github.com/justbobaa",
  linkedin: "https://www.linkedin.com/in/bobatife-owoeye-4b6588237",
};

const navLinks = [
  { label: "About me", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#portfolio" },
];

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero__intro">
        <a className="hero__logo" href="/" aria-label="Home">
          {profile.name.charAt(0)}
        </a>

        <div>
          <p className="hero__greeting">Hi, I am</p>
          <h1 className="hero__name">{profile.name}</h1>
          <p className="hero__role">{profile.role}</p>
          <p className="hero__pitch">{profile.pitch}</p>
          <div className="hero__actions">
          <a className="hero__cta" href="#portfolio">View projects</a>
          <a className="hero__cta hero__cta--outline" href="/cv.pdf" download="Owoeye-Bobatife-CV.pdf">Download CV</a>
          </div>
        </div>

        <ul className="hero__socials">
          <li><a href={`mailto:${profile.email}`}>Email</a></li>
          <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
        </ul>
      </div>

      <div className="hero__visual">
        <nav className="hero__nav" aria-label="Main">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
          <a className="hero__contact" href="#contact">Contact me</a>
        </nav>
        <img className="hero__photo" src={profile.photo} alt={`Portrait of ${profile.name}`} />
      </div>
    </header>
  );
}