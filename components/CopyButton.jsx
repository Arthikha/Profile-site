"use client";
// A button that copies some text (an email, a DOI) and briefly says "Copied".
import { useState } from "react";
import Icon from "./Icon";

export default function CopyButton({ text, label = "Copy", className = "button" }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be blocked (e.g. insecure page); select-and-copy still works.
      window.prompt("Copy this:", text);
    }
  }

  return (
    <button className={className} onClick={copy} aria-live="polite">
      <Icon name={copied ? "check" : "copy"} /> {copied ? "Copied" : label}
    </button>
  );
}
