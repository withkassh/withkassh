"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

export default function Contact() {
  const [time, setTime] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: site.timeZone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contact" className="section contact">
      <h2 className="contact-title">Let’s make it happen.</h2>
      <p className="contact-text">
        Have something in mind? Need an editor, a dev, or both? My inbox is always open.
      </p>
      <div className="contact-row">
        <button type="button" className="email-btn" onClick={copy}>
          {site.email}
          <span className="copy">{copied ? "Copied ✓" : "⧉ copy"}</span>
        </button>
        {time && (
          <span className="local-time">
            <span className="dot" /> It’s {time} in {site.city}
          </span>
        )}
      </div>
      <p className="links">
        <a href={site.links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a href={site.links.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
      </p>
    </section>
  );
}
