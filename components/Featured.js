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

      {main.map((item) => (
        <article key={item.name} className="feature">
          <img
            className="feature__shot"
            src={item.image.src}
            width={item.image.width}
            height={item.image.height}
            alt={item.alt}
            loading="lazy"
          />
          <div>
            <p className="feature__meta">
              {item.kind} · <strong>{item.name}</strong> · {item.where}
            </p>
            <h3 className="feature__result feature__result--main">
              {item.result}
            </h3>
            <p className="feature__text">{item.text}</p>
            <p className="feature__link">
              <a
                className="text-link"
                href={item.link.href}
                target="_blank"
                rel="noreferrer"
              >
                {item.link.title}
              </a>
            </p>
          </div>
        </article>
      ))}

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
