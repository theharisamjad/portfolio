import { about, person } from "../config/config";

export const About = () => (
  <section id="about" className="section wrap" aria-labelledby="about-title">
    <h2 id="about-title" className="section__title">
      About
    </h2>
    <div className="about">
      <img
        className="about__photo"
        src={person.photo.src}
        width={person.photo.width}
        height={person.photo.height}
        alt="Haris Amjad"
      />
      <div className="about__body">
        {about.paragraphs.map((text) => (
          <p key={text} className="about__text">
            {text}
          </p>
        ))}

        <dl className="skills">
          {about.skills.map((group) => (
            <div key={group.group} className="skills__row">
              <dt>{group.group}</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
          <div className="skills__row">
            <dt>Education</dt>
            <dd>
              {about.education
                .map((e) => (e.degree ? `${e.degree}, ${e.school}` : e.school))
                .join("; ")}
            </dd>
          </div>
        </dl>

        <a
          className="text-link"
          href={person.resume}
          target="_blank"
          rel="noreferrer"
        >
          View résumé
        </a>
      </div>
    </div>
  </section>
);
