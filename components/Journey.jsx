// "Journey" section: experience and education as two timelines.
import Section from "./Section";

// One timeline column. Items are listed newest first.
function Timeline({ heading, items }) {
  return (
    <div className="timeline-col">
      <h3 className="col-heading">{heading}</h3>
      <ol className="timeline">
        {items.map((item) => (
          <li key={item.title} className={item.current ? "is-current" : ""}>
            <p className="timeline-period">
              {item.period}
              {item.current && <span className="badge">Current</span>}
            </p>
            <h4>{item.title}</h4>
            {item.detail && <p className="timeline-detail">{item.detail}</p>}
            <p className="timeline-org">{item.org}</p>
            {item.note && <p className="timeline-note">{item.note}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Journey({ experience, education }) {
  return (
    <Section id="journey" title="Journey" intro="Where I've worked and studied.">
      <div className="journey">
        <Timeline heading="Experience" items={experience.map((e) => ({ ...e, title: e.role }))} />
        <Timeline heading="Education" items={education} />
      </div>
    </Section>
  );
}
