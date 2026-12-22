import { person, testimonials } from "../config/config";

export const Testimonials = () => (
  <section
    id="testimonials"
    className="section wrap"
    aria-labelledby="testimonials-title"
  >
    <h2 id="testimonials-title" className="section__title">
      {testimonials.title}
    </h2>
    <p className="testimonials__lead">{testimonials.lead}</p>

    <ul className="testimonials__list">
      {testimonials.items.map((item) => (
        <li key={item.name}>
          <figure className="testimonial">
            <blockquote className="testimonial__quote">
              <p>&ldquo;{item.quote}&rdquo;</p>
            </blockquote>
            <figcaption className="testimonial__by">
              <span className="testimonial__name">{item.name}</span>
              <span>
                {item.role} · {item.company}
              </span>
              <span className="testimonial__source">{testimonials.source}</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>

    <p className="testimonials__more">
      <a
        className="text-link"
        href={person.linkedin}
        target="_blank"
        rel="noreferrer"
      >
        {testimonials.more}
      </a>
    </p>
  </section>
);
