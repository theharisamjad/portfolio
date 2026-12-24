import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedinIn, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { person } from "../config/config";

export const AppTile = ({ product, size = "md" }) =>
  product.icon ? (
    <img
      className={`tile tile--${size}`}
      src={product.icon}
      alt=""
      aria-hidden="true"
    />
  ) : (
    <span
      className={`tile tile--${size}`}
      style={{ background: product.color, color: product.ink || "#FFFFFF" }}
      aria-hidden="true"
    >
      {product.letter}
    </span>
  );

const dock = [
  { label: "Email", href: `mailto:${person.email}`, icon: faEnvelope },
  { label: "WhatsApp", href: person.whatsapp, icon: faWhatsapp, external: true },
  { label: "LinkedIn", href: person.linkedin, icon: faLinkedinIn, external: true },
  { label: "GitHub", href: person.github, icon: faGithub, external: true },
];

/*
 * `bannerKey` changes on every pick so the banner remounts and its
 * animation plays again, even when the same product is picked twice.
 */
export const Phone = ({ products, selectedId, onSelect, bannerKey, picked }) => {
  const selected = products.find((p) => p.id === selectedId);

  return (
    <div className="phone">
      <div className="phone__screen">
        <div className="phone__status" aria-hidden="true">
          <span>9:41</span>
          <span className="phone__battery" />
        </div>

        <div
          key={bannerKey}
          className={`banner${picked ? " banner--picked" : ""}`}
          aria-hidden="true"
        >
          <AppTile product={selected} size="sm" />
          <span className="banner__text">
            <span className="banner__app">
              {selected.name}
              <span className="banner__time">now</span>
            </span>
            {selected.notification}
          </span>
        </div>

        <ul className="phone__grid" aria-label="Products">
          {products.map((product, index) => (
            <li key={product.id} style={{ "--i": index }}>
              <button
                type="button"
                className="app"
                aria-pressed={product.id === selectedId}
                onClick={() => onSelect(product.id)}
              >
                <AppTile product={product} />
                <span className="app__label">{product.name}</span>
              </button>
            </li>
          ))}
        </ul>

        <ul className="phone__dock" aria-label="Contact links">
          {dock.map((item) => (
            <li key={item.label}>
              <a
                className="dock-app"
                href={item.href}
                aria-label={item.label}
                {...(item.external
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                <FontAwesomeIcon icon={item.icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
