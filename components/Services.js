import { services } from "../config/config";

const groups = [...new Set(services.packages.map((pkg) => pkg.group))];

// `onAsk` picks the package in the contact form the link jumps to.
export const Services = ({ onAsk }) => (
  <section id="services" className="section wrap" aria-labelledby="services-title">
    <h2 id="services-title" className="section__title">
      {services.title}
    </h2>
    <p className="services__lead">{services.lead}</p>

    {groups.map((group) => (
      <div key={group} className="offer-group">
        <h3 className="offer-group__title">{group}</h3>
        <ul className="offers">
          {services.packages
            .filter((pkg) => pkg.group === group)
            .map((pkg) => (
              <li
                key={pkg.id}
                className={`offer${pkg.id === "check" ? " offer--free" : ""}`}
              >
                <div className="offer__what">
                  <h4 className="offer__name">{pkg.name}</h4>
                  <p className="offer__summary">{pkg.summary}</p>
                </div>
                <p className="offer__includes">{pkg.includes}</p>
                <div className="offer__cost">
                  <p className="offer__price">{pkg.price}</p>
                  <p className="offer__time">{pkg.time}</p>
                  <a
                    className="text-link"
                    href="#contact"
                    onClick={() => onAsk(pkg.name)}
                  >
                    {pkg.cta}
                  </a>
                </div>
              </li>
            ))}
        </ul>
      </div>
    ))}

    <p className="services__how">{services.howItRuns}</p>
  </section>
);
