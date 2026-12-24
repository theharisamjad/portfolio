import { useState } from "react";
import { contact, person, services } from "../config/config";

const { form } = contact;

const messageFrom = ({ name, detail, goals }, topic) => {
  const question = form.details[topic] ?? form.details.default;

  return [
    name.trim() ? `Hi Haris, I'm ${name.trim()}.` : "Hi Haris,",
    `I'm interested in: ${topic}`,
    goals.length > 0 && `I'd like: ${goals.join(", ").toLowerCase()}`,
    detail.trim() && `${question.prefix}: ${detail.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");
};

/*
 * Tapping the choices writes the message in the preview. `topic` lives in the
 * page, so a package's link in the price list can pick it too.
 */
export const ContactForm = ({ topic, onTopic }) => {
  const [values, setValues] = useState({ name: "", detail: "", goals: [] });
  const question = form.details[topic] ?? form.details.default;
  const message = messageFrom(values, topic);

  const setText = (event) =>
    setValues((v) => ({ ...v, [event.target.name]: event.target.value }));

  const toggleGoal = (goal) =>
    setValues((v) => ({
      ...v,
      // Filtering the full list keeps the goals in the order shown.
      goals: form.goals.filter((g) =>
        g === goal ? !v.goals.includes(g) : v.goals.includes(g)
      ),
    }));

  const submit = (event) => {
    event.preventDefault();
    const text = encodeURIComponent(message);

    if (event.nativeEvent.submitter?.value === "email") {
      window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(topic)}&body=${text}`;
    } else {
      window.open(`${person.whatsapp}?text=${text}`, "_blank", "noopener");
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <h3 className="form__title">{form.title}</h3>

      <fieldset className="form__group">
        <legend>What do you need?</legend>
        <div className="chips">
          {services.packages.map((pkg) => (
            <label key={pkg.id} className="chip">
              <input
                type="radio"
                name="topic"
                value={pkg.name}
                checked={topic === pkg.name}
                onChange={() => onTopic(pkg.name)}
              />
              <span>{pkg.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="form__group">
        <legend>What would you like? Pick any.</legend>
        <div className="chips">
          {form.goals.map((goal) => (
            <label key={goal} className="chip">
              <input
                type="checkbox"
                checked={values.goals.includes(goal)}
                onChange={() => toggleGoal(goal)}
              />
              <span>{goal}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="form__row">
        <label className="form__field">
          Your name
          <input
            name="name"
            autoComplete="name"
            required
            value={values.name}
            onChange={setText}
          />
        </label>

        <label className="form__field">
          {question.label}
          <input
            name="detail"
            placeholder={question.placeholder}
            value={values.detail}
            onChange={setText}
          />
        </label>
      </div>

      <div className="preview">
        <p className="preview__label">Your message</p>
        {/* The key replays the pop when a choice changes, not on typing. */}
        <p
          key={`${topic}|${values.goals.join()}`}
          className="preview__bubble"
        >
          {message}
        </p>
      </div>

      <div className="form__actions">
        <button className="button" type="submit" value="whatsapp">
          {form.viaWhatsapp}
        </button>
        <button
          className="button button--outline"
          type="submit"
          value="email"
        >
          {form.viaEmail}
        </button>
      </div>
      <p className="form__note">{form.note}</p>
    </form>
  );
};
