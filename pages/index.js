import React, { Fragment, useCallback, useState } from "react";
import { Seo } from "../components/Seo";
import { SiteHeader } from "../components/SiteHeader";
import { Featured } from "../components/Featured";
import { Phone } from "../components/Phone";
import { ProductDetails } from "../components/ProductDetails";
import { WorkTable } from "../components/WorkTable";
import { Rescue } from "../components/Rescue";
import { Testimonials } from "../components/Testimonials";
import { Services } from "../components/Services";
import { Faq } from "../components/Faq";
import { About } from "../components/About";
import { Contact } from "../components/Contact";
import {
  defaultProductId,
  hero,
  person,
  products,
  SEO,
  services,
  workIntro,
} from "../config/config";

export default function Home() {
  const [selectedId, setSelectedId] = useState(defaultProductId);
  // `picked` switches animations from the page-load timing to the
  // faster pick timing; `bannerKey` replays the banner on every pick.
  const [picked, setPicked] = useState(false);
  const [bannerKey, setBannerKey] = useState(0);
  // The package chosen in the contact form.
  const [topic, setTopic] = useState(services.packages[0].name);

  const select = useCallback((id, { fromTable = false } = {}) => {
    setSelectedId(id);
    setPicked(true);
    setBannerKey((key) => key + 1);

    if (fromTable) {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      document
        .getElementById("work")
        ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }
  }, []);

  const selected = products.find((p) => p.id === selectedId);

  return (
    <>
      <Seo seo={SEO} />
      <SiteHeader />

      <main>
        <section className="hero wrap" aria-labelledby="hero-title">
          <p className="hero__eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero__title">
            {hero.lines.map((line, index) => (
              <Fragment key={line}>
                {index > 0 && " "}
                <span className="hero__line">
                  <span style={{ "--i": index }}>{line}</span>
                </span>
              </Fragment>
            ))}
          </h1>
          <img
            className="hero__photo"
            src={person.photo.src}
            width={person.photo.width}
            height={person.photo.height}
            alt="Haris Amjad"
          />
          <p className="hero__lead">{hero.lead}</p>
          <div className="hero__actions">
            <a className="button" href="#contact">
              {hero.primary}
            </a>
            <a className="text-link" href="#services">
              {hero.secondary}
            </a>
          </div>
        </section>

        <Featured />

        <Services onAsk={setTopic} />

        <section id="work" className="work wrap" aria-labelledby="work-title">
          <div className="work__intro">
            <h2 id="work-title" className="work__title">
              {workIntro.title}
            </h2>
            <p className="work__hint">{workIntro.hint}</p>
            <div className="work__actions">
              <a className="button" href="#contact">
                Get in touch
              </a>
            </div>
          </div>

          <Phone
            products={products}
            selectedId={selectedId}
            onSelect={select}
            bannerKey={bannerKey}
            picked={picked}
          />

          <ProductDetails product={selected} picked={picked} />
        </section>

        <WorkTable
          products={products}
          selectedId={selectedId}
          onSelect={select}
        />

        <Rescue />

        <Testimonials />

        <Faq />

        <About />
      </main>

      <Contact topic={topic} onTopic={setTopic} />
    </>
  );
}
