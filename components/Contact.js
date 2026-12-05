import { contact, person } from "../config/config";

export const Contact = () => (
  <footer id="contact" className="contact">
    <div className="wrap">
      <h2 className="contact__title">{contact.title}</h2>
      <p className="contact__text">{contact.description}</p>
      <a className="contact__email" href={`mailto:${person.email}`}>
        {person.email}
      </a>
      <a className="contact__phone" href={person.phoneHref}>
        {person.phone}
      </a>
      <div className="contact__foot">
        <ul className="contact__links">
          <li>
            <a href={person.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={person.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href={person.resume} target="_blank" rel="noreferrer">
              View résumé
            </a>
          </li>
        </ul>
        <p className="contact__copy">© {person.copyrightYear} {person.name}</p>
      </div>
    </div>
  </footer>
);
