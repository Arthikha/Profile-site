"use client";
// "Projects" section: filter buttons, the grid of project cards, and the
// detail window. Also listens for clicks on skills (see Skills.jsx) so a
// visitor can jump from a skill to the projects that use it.

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Section from "./Section";
import ProjectCover from "./ProjectCover";
import ProjectModal from "./ProjectModal";
import { techMatches } from "@/lib/tech";

export default function Projects({ projects, categories }) {
  const [category, setCategory] = useState("all");
  const [tech, setTech] = useState(null);
  const [openId, setOpenId] = useState(null);

  // Looks up the readable names of a project's categories.
  const categoryLabels = useCallback(
    (p) => p.categories.map((id) => categories.find((c) => c.id === id)?.label ?? id),
    [categories]
  );

  // The projects that pass the current filter.
  const visible = useMemo(
    () =>
      projects.filter((p) =>
        tech
          ? p.tech.some((t) => techMatches(tech, t))
          : category === "all" || p.categories.includes(category)
      ),
    [projects, category, tech]
  );

  // How many projects each filter button would show.
  const countFor = (id) =>
    id === "all" ? projects.length : projects.filter((p) => p.categories.includes(id)).length;

  // Opens a project and puts it in the address bar (#project-iotea),
  // so you can send someone a direct link to one project.
  function openProject(id) {
    setOpenId(id);
    history.replaceState(null, "", `#project-${id}`);
  }
  function closeProject() {
    setOpenId(null);
    if (location.hash.startsWith("#project-")) history.replaceState(null, "", "#projects");
  }

  // Opens the project named in the address bar, both when the page first
  // loads and when a link such as <a href="#project-cts-guard"> is clicked.
  useEffect(() => {
    const fromHash = () => {
      const id = location.hash.replace("#project-", "");
      if (location.hash.startsWith("#project-") && projects.some((p) => p.id === id)) {
        document.getElementById("projects")?.scrollIntoView();
        setOpenId(id);
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [projects]);

  // Listens for "show projects using X" from the Skills section.
  useEffect(() => {
    const onFilter = (e) => {
      setTech(e.detail);
      setCategory("all");
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener("filter-tech", onFilter);
    return () => window.removeEventListener("filter-tech", onFilter);
  }, []);

  const filters = [{ id: "all", label: "All" }, ...categories];
  const openProjectData = projects.find((p) => p.id === openId) ?? null;

  return (
    <Section id="projects" title="Projects">
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((f) => {
          const n = countFor(f.id);
          if (n === 0) return null;
          const pressed = !tech && category === f.id;
          return (
            <button
              key={f.id}
              className="filter"
              aria-pressed={pressed}
              onClick={() => { setTech(null); setCategory(f.id); }}
            >
              {f.label} <span className="filter-count">{n}</span>
            </button>
          );
        })}
      </div>

      {tech && (
        <p className="tech-filter" role="status">
          Projects using <strong>{tech}</strong>
          <button className="text-button" onClick={() => setTech(null)}>Show all projects</button>
        </p>
      )}

      <ul className="project-grid">
        {visible.map((p) => {
          const featured = p.status === "ongoing" && category === "all" && !tech;
          const extra = p.tech.length - 4;
          return (
            <li key={p.id} className={`project-card ${featured ? "is-featured" : ""}`}>
              <div className="project-cover">
                {p.images.length > 0 ? (
                  <Image
                    src={p.images[0].src}
                    alt=""
                    fill
                    sizes={featured ? "(max-width: 760px) 100vw, 760px" : "(max-width: 760px) 100vw, 380px"}
                  />
                ) : (
                  <ProjectCover id={p.id} label={categoryLabels(p).join(" + ")} />
                )}
                {p.images.length > 1 && <span className="photo-count">{p.images.length} pictures</span>}
              </div>
              <div className="project-body">
                <p className="project-period">
                  {p.period}
                  {p.status === "ongoing" && <span className="badge">Ongoing</span>}
                </p>
                <h3>
                  <button className="project-open" onClick={() => openProject(p.id)}>
                    {p.title}
                  </button>
                </h3>
                <p className="project-summary">{p.summary}</p>
                <ul className="tags" aria-label="Technologies">
                  {p.tech.slice(0, 4).map((t) => <li key={t}>{t}</li>)}
                  {extra > 0 && <li className="tag-more">+{extra}</li>}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>

      <ProjectModal project={openProjectData} categoryLabels={categoryLabels} onClose={closeProject} />
    </Section>
  );
}
