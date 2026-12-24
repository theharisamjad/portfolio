import { contact, person } from "../config/config";
import { ContactForm } from "./ContactForm";

export const Contact = ({ topic, onTopic }) => (
  <footer id="contact" className="contact">
    <div className="wrap">
      <div className="contact__main">
        <div>
          <h2 className="contact__title">{contact.title}</h2>
          <p className="contact__text">{contact.description}</p>
          <a className="contact__email" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <a className="contact__phone" href={person.phoneHref}>
            {person.phone}
          </a>
          <a
            className="contact__phone"
            href={person.whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            {contact.whatsapp}
          </a>
        </div>
        <ContactForm topic={topic} onTopic={onTopic} />
      </div>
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
