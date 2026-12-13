// The home page. It runs at build time: it collects your text from
// data/profile.js and your pictures from public/, then hands both to
// the components that draw each section.

import * as profile from "@/data/profile";
import { withProjectImages, getProfilePhoto, getCvUrl, listImages } from "@/lib/media";

import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Journey from "@/components/Journey";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import Skills from "@/components/Skills";
import Recognition from "@/components/Recognition";
import Volunteering from "@/components/Volunteering";
import Contact from "@/components/Contact";

export default function Home() {
  const projects = withProjectImages(profile.projects);
  const photo = getProfilePhoto();
  const cvUrl = getCvUrl();
  const isDev = process.env.NODE_ENV === "development";

  const sections = [
    { id: "about", label: "About" },
    { id: "journey", label: "Journey" },
    { id: "projects", label: "Projects" },
    { id: "research", label: "Research" },
    { id: "skills", label: "Skills" },
    { id: "recognition", label: "Recognition" },
    { id: "volunteering", label: "Volunteering" },
    { id: "contact", label: "Contact" },
  ];

  // Every technology used in any project, so Skills can link to them.
  const projectTech = projects.flatMap((p) => p.tech);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav name={profile.site.shortName} sections={sections} />
      <main id="main">
        <Hero site={profile.site} cvUrl={cvUrl} />
        <About about={profile.about} photo={photo} name={profile.site.name} />
        <Journey experience={profile.experience} education={profile.education} />
        <Projects projects={projects} categories={profile.categories} />
        <Research publications={profile.publications} />
        <Skills skills={profile.skills} projectTech={projectTech} />
        <Recognition awards={profile.awards} certifications={profile.certifications} />
        <Volunteering items={profile.volunteering} />
        <Contact site={profile.site} cvUrl={cvUrl} />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} {profile.site.name}</p>
      </footer>
    </>
  );
}
