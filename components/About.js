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
      </div>
    </div>
  </section>
);
