// The first screen: your name, one-line summary, what you're doing now,
// and the main buttons, over the interactive flow field.

import FlowField from "./FlowField";
import Icon from "./Icon";

export default function Hero({ site, cvUrl }) {
  const [first, ...rest] = site.name.split(" ");
  return (
    <section className="hero" id="top">
      <FlowField />
      <div className="hero-inner">
        <h1 className="hero-name">
          <span>{first}</span>
          <span>{rest.join(" ")}</span>
        </h1>
        <p className="hero-headline">{site.headline}</p>
        {site.now && (
          <p className="hero-now">
            <span className="pulse" aria-hidden="true" />
            <span><strong>Now:</strong> {site.now}</span>
          </p>
        )}
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">See my projects</a>
          {cvUrl && (
            <a className="button" href={cvUrl} download>
              <Icon name="download" /> Download CV
            </a>
          )}
          {site.github && (
            <a className="button" href={site.github} target="_blank" rel="noopener noreferrer">
              <Icon name="github" /> GitHub
            </a>
          )}
          {site.linkedin && (
            <a className="button" href={site.linkedin} target="_blank" rel="noopener noreferrer">
              <Icon name="linkedin" /> LinkedIn
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
