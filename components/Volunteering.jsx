// "Volunteering" section: roles in events, clubs and workshops.
import Section from "./Section";

export default function Volunteering({ items }) {
  return (
    <Section id="volunteering" title="Volunteering" intro="Events, workshops and student organisations I've helped run.">
      <ul className="plain-list volunteer-list">
        {items.map((v) => (
          <li key={v.role + v.org}>
            <div>
              <p className="plain-title">{v.org}</p>
              <p className="plain-detail">{v.role}</p>
            </div>
            <span className="plain-date">{v.period}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
