// Decides whether a skill name (e.g. "React") matches a project's
// technology name (e.g. "React (Vite)"). Used to link Skills to Projects.

// Lower-cases a name and removes ".js" and spaces at the ends.
function normalise(name) {
  return name.toLowerCase().replace(/\.js\b/g, "").trim();
}

// True when the names are equal, or the project name starts with the
// skill name followed by a separator. So "ESP32" matches "ESP32-C3" and
// "AWS" matches "AWS Lambda", but "Java" does NOT match "JavaScript".
export function techMatches(skill, tech) {
  const a = normalise(skill), b = normalise(tech);
  if (a === b) return true;
  return b.startsWith(a) && /[^a-z0-9+#]/.test(b[a.length]);
}
