// "Research" section: your publications.
import Section from "./Section";
import Icon from "./Icon";
import CopyButton from "./CopyButton";

export default function Research({ publications }) {
  return (
    <Section id="research" title="Research" intro="Published work.">
      <ul className="publications">
        {publications.map((pub) => (
          <li key={pub.doi} className="publication">
            <p className="publication-venue">{pub.venue}, {pub.date}</p>
            <h3>{pub.title}</h3>
            <div className="publication-actions">
              <a className="button" href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer">
                <Icon name="external" /> Read the paper
              </a>
              <CopyButton text={pub.doi} label="Copy DOI" />
              {pub.project && (
                <a className="text-button" href={`#project-${pub.project}`}>
                  See the project
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
