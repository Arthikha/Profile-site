// "Contact" section: email (with a copy button) and other links.
import Section from "./Section";
import Icon from "./Icon";
import CopyButton from "./CopyButton";

export default function Contact({ site, cvUrl }) {
  const hasAny = site.email || site.github || site.linkedin || cvUrl;
  return (
    <Section id="contact" title="Get in touch" className="contact">
      <p className="contact-lead">
        I'm looking for opportunities in robotics, embedded systems and computer vision. I'd be glad to hear about research, internships or projects.
      </p>
      {hasAny ? (
        <div className="contact-actions">
          {site.email && (
            <>
              <a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
              <CopyButton text={site.email} label="Copy email" />
            </>
          )}
          {site.linkedin && (
            <a className="button" href={site.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" /> LinkedIn</a>
          )}
          {site.github && (
            <a className="button" href={site.github} target="_blank" rel="noopener noreferrer"><Icon name="github" /> GitHub</a>
          )}
        </div>
      ) : (
        process.env.NODE_ENV === "development" && (
          <p className="empty-hint">Add email, GitHub username and LinkedIn link in <code>data/profile.js</code>.</p>
        )
      )}
      <p className="contact-place">{site.location}.</p>
    </Section>
  );
}
