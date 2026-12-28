import "./Contact.css";

// Replace the placeholders with your own details.
const email = "owoeyeboba@gmail.com";
const links = [
  { label: "GitHub", href: "https://github.com/justbobaa" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/bobatife-owoeye-4b6588237" },
];

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <h2 className="contact__title">Contact me</h2>
      <p className="contact__text">Have a role or a project in mind? I'd love to hear about it.</p>
      <a className="contact__email" href={`mailto:${email}`}>Email me</a>
      <ul className="contact__links">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
          </li>
        ))}
      </ul>
    </footer>
  );
}