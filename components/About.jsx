// "About" section: your photo, a short introduction, interests and hobbies.
import Image from "next/image";
import Section from "./Section";

export default function About({ about, photo, name }) {
  const initials = name.split(" ").map((w) => w[0]).join("");
  return (
    <Section id="about" title="About me">
      <div className="about">
        <figure className="about-photo">
          {photo ? (
            <Image src={photo.src} alt={name} fill sizes="(max-width: 760px) 60vw, 300px" priority />
          ) : (
            // Shown until a photo is added to public/images/profile/
            <div className="about-monogram" aria-hidden="true">{initials}</div>
          )}
        </figure>
        <div className="about-text">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
          <dl className="interests">
            {about.interests.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
          <p className="hobbies">
            <span>Away from the bench:</span> {about.hobbies.join(", ")}.
          </p>
        </div>
      </div>
    </Section>
  );
}
