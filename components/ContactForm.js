import { useState } from "react";
import { contact, person, services } from "../config/config";

const { form } = contact;

const messageFrom = ({ topic, name, question, picks, other, field, detail }) =>
  [
    name.trim() ? `Hi Haris, I'm ${name.trim()}.` : "Hi Haris,",
    `I'm interested in: ${topic}`,
    picks.length > 0 && `${question.prefix}: ${picks.join(", ")}`,
    other.trim() && `${question.other.prefix}: ${other.trim()}`,
    detail.trim() && `${field.prefix}: ${detail.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

/*
 * Tapping the choices writes the message in the preview, and the package picks
 * which questions show. `topic` lives in the page, so a package's link in the
 * price list can pick it too.
 */
export const ContactForm = ({ topic, onTopic }) => {
  const [name, setName] = useState("");
  // Answers are kept per package and per field, so switching packages never
  // carries over an answer to a different question, and switching back keeps it.
  const [picksByTopic, setPicksByTopic] = useState({});
  const [details, setDetails] = useState({});
  const [others, setOthers] = useState({});

  const question = form.questions[topic];
  const field = form.fields[question.detail];
  const picks = picksByTopic[topic] ?? [];
  const detail = details[question.detail] ?? "";
  const showOther = picks.includes(question.other?.option);
  const other = showOther ? others[topic] ?? "" : "";
  const message = messageFrom({
    topic,
    name,
    question,
    picks,
    other,
    field,
    detail,
  });

  const togglePick = (option) =>
    setPicksByTopic((all) => ({
      ...all,
      // Filtering the full list keeps the picks in the order shown.
      [topic]: question.options.filter((o) =>
        o === option ? !picks.includes(o) : picks.includes(o)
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

      <fieldset key={topic} className="form__group form__group--swap">
        <legend>{question.label} Pick any.</legend>
        <div className="chips">
          {question.options.map((option) => (
            <label key={option} className="chip">
              <input
                type="checkbox"
                checked={picks.includes(option)}
                onChange={() => togglePick(option)}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {showOther && (
        <label className="form__field form__group--swap">
          {question.other.label}
          <textarea
            name="other"
            rows={3}
            required
            placeholder={question.other.placeholder}
            value={other}
            onChange={(event) =>
              setOthers((all) => ({ ...all, [topic]: event.target.value }))
            }
          />
        </label>
      )}

      <div className="form__row">
        <label className="form__field">
          Your name
          <input
            name="name"
            autoComplete="name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>

        <label className="form__field">
          {field.label}
          <input
            name="detail"
            placeholder={field.placeholder}
            value={detail}
            onChange={(event) =>
              setDetails((all) => ({
                ...all,
                [question.detail]: event.target.value,
              }))
            }
          />
        </label>
      </div>

      <div className="preview">
        <p className="preview__label">Your message</p>
        {/* The key replays the pop when a choice changes, not on typing. */}
        <p
          key={`${topic}|${picks.join()}`}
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
