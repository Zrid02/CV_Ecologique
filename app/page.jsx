import { cv } from "../data/cv";

export default function Page() {
  return (
    <main>
      <header>
        <h1>{cv.name}</h1>
        <p>{cv.title}</p>
        <p className="contact">
          <a href={`mailto:${cv.email}`}>{cv.email}</a>
          {cv.links.map((link) => (
            <a key={link.label} href={link.url}>
              {link.label}
            </a>
          ))}
        </p>
      </header>

      <section aria-labelledby="profil">
        <h2 id="profil">Profil</h2>
        <p>{cv.summary}</p>
      </section>

      <section aria-labelledby="formation">
        <h2 id="formation">Formation</h2>
        {cv.education.map((item) => (
          <article key={`${item.school}-${item.period}`}>
            <h3>{item.title}</h3>
            <p className="period">
              {item.school} — {item.period}
            </p>
          </article>
        ))}
      </section>

      <section aria-labelledby="experiences">
        <h2 id="experiences">Experience</h2>
        {cv.experiences.map((item) => (
          <article key={`${item.company}-${item.period}`}>
            <h3>
              {item.role} — {item.company}
            </h3>
            <p className="period">{item.period}</p>
            <p>{item.description}</p>
          </article>
        ))}
      </section>

      <section aria-labelledby="competences">
        <h2 id="competences">Competences</h2>
        <ul>
          {cv.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      {cv.projects.length > 0 && (
        <section aria-labelledby="projets">
          <h2 id="projets">Projets</h2>
          {cv.projects.map((project) => (
            <article key={project.name}>
              <h3>
                <a href={project.url}>{project.name}</a>
              </h3>
              <p>{project.description}</p>
            </article>
          ))}
        </section>
      )}

      <section aria-labelledby="interets">
        <h2 id="interets">Centres d'interet</h2>
        <ul>
          {cv.interests.map((interest) => (
            <li key={interest}>{interest}</li>
          ))}
        </ul>
      </section>

      <footer>
        <small>© {new Date().getFullYear()} {cv.name}. Tous droits réservés.</small>
      </footer>
    </main>
  );
}
