import "./About.css";

// Edit the text and skills to match you.
const bio = [
  "Hi, I’m Owoeye Bobatife (Boba)—a frontend software engineer based in Lagos who cares as much about how code holds up under the hood as how it looks on screen.",
  "​I specialize in building responsive, clean interfaces using TypeScript, JavaScript, React, Vue.js, and Tailwind CSS. One thing that sets my workflow apart is a bit of an obsession with reliability: I love diving into automated unit testing and static analysis (Jest, Vitest, SonarQube/SonarCloud) to make sure everything I ship is solid and maintainable.",
  "​Before pivoting into tech, I earned a degree in Human Kinetics—an unexpected detour that actually taught me a lot about how systems work, discipline, and breaking complex problems down into manageable steps. Right now, I’m actively expanding into fullstack development to own the entire lifecycle of the products I build. When I’m away from the keyboard, you’ll probably find me tracking progressive overload at the gym, getting lost in a massive open-world RPG, or reading fiction",
];

const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "HTML", "CSS"] },
  { group: "Frameworks", items: ["React", "Vue 3", "Nuxt", "Tailwind CSS", "Pinia"] },
  { group: "Testing & Quality", items: ["Jest", "Vitest", "SonarQube/SonarCloud"] },
  { group: "Architecture & Tools", items: ["Module Federation", "Vite", "Git", "GitHub", "REST APIs"] },
];

export default function About() {
  return (
    <section className="about" id="about">
      <div>
        <h2 className="about__title">About me</h2>
        {bio.map((paragraph) => (
          <p className="about__text" key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div id="skills">
        <h2 className="about__title">Skills</h2>
        {skills.map(({ group, items }) => (
          <div key={group}>
            <h3 className="about__group">{group}</h3>
            <ul className="about__list">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}