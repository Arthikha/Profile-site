// Shared wrapper for every section: gives it an id (for the menu links),
// a heading, an optional one-line intro, and consistent spacing.
export default function Section({ id, title, intro, children, className = "" }) {
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <div className="section-head">
        <h2 id={`${id}-title`}>{title}</h2>
        {intro && <p className="section-intro">{intro}</p>}
      </div>
      {children}
    </section>
  );
}
