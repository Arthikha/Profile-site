"use client";

import Section from "./Section";
import { techMatches } from "@/lib/tech";

export default function Skills({ skills, projectTech }) {
  // How many project technologies match this skill.
  const uses = (skill) => projectTech.filter((t) => techMatches(skill, t)).length;

  // Tells the Projects section to filter.
  function showProjects(skill) {
    window.dispatchEvent(new CustomEvent("filter-tech", { detail: skill }));
  }

  return (
    <Section id="skills" title="Skills" intro="Underlined skills are used in my projects. Select one to see where.">
      <dl className="skills">
        {skills.map(({ group, items }) => (
          <div className="skill-group" key={group}>
            <dt>{group}</dt>
            <dd>
              <ul>
                {items.map((skill) => {
                  const n = uses(skill);
                  return (
                    <li key={skill}>
                      {n > 0 ? (
                        <button
                          className="skill-link"
                          onClick={() => showProjects(skill)}
                          title={`Show ${n} project${n > 1 ? "s" : ""} using ${skill}`}
                        >
                          {skill}
                        </button>
                      ) : (
                        <span>{skill}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
