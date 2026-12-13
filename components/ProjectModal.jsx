"use client";
// The detail window that opens when you click a project: a picture
// slideshow (if the project has pictures), the full description,
// your contribution, technologies and links.

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Icon from "./Icon";
import ProjectCover from "./ProjectCover";

// Picture slideshow with arrow buttons, thumbnails and keyboard arrows.
function Slideshow({ images, title }) {
  const [index, setIndex] = useState(0);
  const count = images.length;
  const go = (step) => setIndex((i) => (i + step + count) % count);

  // Left/right arrow keys change the picture while the window is open.
  useEffect(() => {
    if (count < 2) return;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const current = images[index];
  return (
    <div className="slideshow">
      <figure className="slide">
        <div className="slide-frame">
          <Image
            key={current.src}
            src={current.src}
            alt={current.caption || title}
            fill
            sizes="(max-width: 900px) 100vw, 860px"
          />
          {count > 1 && (
            <>
              <button className="slide-nav prev" onClick={() => go(-1)} aria-label="Previous picture">
                <Icon name="left" />
              </button>
              <button className="slide-nav next" onClick={() => go(1)} aria-label="Next picture">
                <Icon name="right" />
              </button>
            </>
          )}
        </div>
        <figcaption>
          <span>{current.caption}</span>
          {count > 1 && <span className="slide-count">{index + 1} of {count}</span>}
        </figcaption>
      </figure>
      {count > 1 && (
        <div className="thumbs" role="tablist" aria-label="Pictures">
          {images.map((img, i) => (
            <button
              key={img.src}
              role="tab"
              aria-selected={i === index}
              aria-label={img.caption || `Picture ${i + 1}`}
              className="thumb"
              onClick={() => setIndex(i)}
            >
              <Image src={img.src} alt="" fill sizes="96px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectModal({ project, categoryLabels, onClose }) {
  const dialogRef = useRef(null);

  // Opens the native <dialog> as a modal. The browser then handles
  // focus and the Escape key for us.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  // Clicking the dark backdrop (outside the panel) closes the window.
  function onBackdropClick(e) {
    if (e.target === dialogRef.current) onClose();
  }

  const p = project;
  return (
    <dialog
      ref={dialogRef}
      className="modal"
      onClose={onClose}
      onClick={onBackdropClick}
      aria-labelledby="modal-title"
    >
      {p && (
        <div className="modal-panel">
          <button className="icon-button modal-close" onClick={onClose} aria-label="Close project">
            <Icon name="close" />
          </button>
          {p.images.length > 0 ? (
            <Slideshow images={p.images} title={p.title} />
          ) : (
            <div className="modal-cover">
              <ProjectCover id={p.id} label={categoryLabels(p).join(" + ")} />
            </div>
          )}
          <div className="modal-body">
            <p className="modal-meta">
              {p.period}
              {p.status === "ongoing" && <span className="badge">Ongoing</span>}
              {p.note && <span className="modal-note">{p.note}</span>}
            </p>
            <h3 id="modal-title">{p.title}</h3>
            <p className="modal-summary">{p.summary}</p>
            {p.points?.length > 0 && (
              <ul className="modal-points">
                {p.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            )}
            {p.contribution && (
              <div className="modal-contribution">
                <h4>My part</h4>
                <p>{p.contribution}</p>
              </div>
            )}
            <ul className="tags" aria-label="Technologies">
              {p.tech.map((t) => <li key={t}>{t}</li>)}
            </ul>
            {(p.links.code || p.links.paper || p.links.demo) && (
              <div className="modal-links">
                {p.links.code && (
                  <a className="button" href={p.links.code} target="_blank" rel="noopener noreferrer">
                    <Icon name="github" /> Source code
                  </a>
                )}
                {p.links.paper && (
                  <a className="button" href={p.links.paper} target="_blank" rel="noopener noreferrer">
                    <Icon name="external" /> Read the paper
                  </a>
                )}
                {p.links.demo && (
                  <a className="button" href={p.links.demo} target="_blank" rel="noopener noreferrer">
                    <Icon name="external" /> Live demo
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
