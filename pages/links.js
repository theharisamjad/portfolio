import Link from "next/link";
import { Seo } from "../components/Seo";
import { links, person, SEO } from "../config/config";

export default function Links() {
  return (
    <>
      <Seo
        seo={SEO}
        path="/links"
        title={`Links | ${person.name}`}
        description={links.seoDescription}
      />

      <main className="links wrap">
        <img
          className="links__photo"
          src={person.photo.src}
          width={person.photo.width}
          height={person.photo.height}
          alt="Haris Amjad"
        />
        <h1 className="links__name">{links.title}</h1>
        <p className="links__desc">{links.description}</p>
        <ul className="links__list">
          {links.cards.map((card) => {
            const internal = card.link.startsWith("/");
            return (
              <li key={card.title}>
                {internal ? (
                  <Link href={card.link}>{card.title}</Link>
                ) : (
                  <a href={card.link} target="_blank" rel="noreferrer">
                    {card.title}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
        <p className="links__copy">© {person.copyrightYear} {person.name}</p>
      </main>
    </>
  );
}
