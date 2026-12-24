import { clientQuote, featured } from "../config/config";

export const Featured = () => {
  const { main, others } = featured;

  return (
    <section
      id="results"
      className="section wrap"
      aria-labelledby="results-title"
    >
      <h2 id="results-title" className="section__title">
        {featured.title}
      </h2>

      <article className="feature">
        <img
          className="feature__shot"
          src={main.image.src}
          width={main.image.width}
          height={main.image.height}
          alt={main.alt}
          loading="lazy"
        />
        <div>
          <p className="feature__meta">
            <strong>{main.name}</strong> · {main.where}
          </p>
          <h3 className="feature__result feature__result--main">
            {main.result}
          </h3>
          <p className="feature__text">{main.text}</p>
          <p className="feature__link">
            <a
              className="text-link"
              href={main.link.href}
              target="_blank"
              rel="noreferrer"
            >
              {main.link.title}
            </a>
          </p>
        </div>
      </article>

      <ul className="feature-grid">
        {others.map((item) => (
          <li key={item.name}>
            <img className="tile tile--md" src={item.icon} alt="" />
            <p className="feature__meta">
              <strong>{item.name}</strong> · {item.where}
            </p>
            <h3 className="feature__result">{item.result}</h3>
            <p className="feature__text">{item.text}</p>
          </li>
        ))}
      </ul>

      <figure className="client-quote">
        <blockquote>
          <p>&ldquo;{clientQuote.quote}&rdquo;</p>
        </blockquote>
        <figcaption>
          <strong>{clientQuote.name}</strong>, {clientQuote.role.toLowerCase()},{" "}
          {clientQuote.company}
        </figcaption>
      </figure>
    </section>
  );
};
