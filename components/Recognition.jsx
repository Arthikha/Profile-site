// "Recognition" section: awards and certifications side by side.
import Section from "./Section";

function List({ heading, items }) {
  return (
    <div>
      <h3 className="col-heading">{heading}</h3>
      <ul className="plain-list">
        {items.map((item) => (
          <li key={item.title}>
            <div>
              <p className="plain-title">{item.title}</p>
              <p className="plain-detail">{item.detail}</p>
            </div>
            <span className="plain-date">{item.year}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Recognition({ awards, certifications }) {
  return (
    <Section id="recognition" title="Recognition" intro="Competitions, awards and certificates.">
      <div className="two-col">
        <List heading="Awards and competitions" items={awards} />
        <List heading="Certifications" items={certifications} />
      </div>
    </Section>
  );
}
