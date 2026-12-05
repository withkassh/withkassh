"use client";

import { useEffect, useMemo, useState } from "react";
import { site } from "@/lib/site";
import SectionHead from "./SectionHead";

type Day = { date: string; count: number; level: number };

const COLORS = ["#ECECEA", "#CFDDFB", "#93B3F6", "#5A8BF1", "#2F6FED"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Stand-in pattern shown until a GitHub username is set in lib/site.ts
function sampleDays(): Day[] {
  const out: Day[] = [];
  const today = new Date();
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280), seed / 233280);
  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const v = rnd() * (0.55 + 0.45 * Math.sin(i / 50));
    const level = v < 0.2 ? 0 : v < 0.35 ? 1 : v < 0.5 ? 2 : v < 0.65 ? 3 : 4;
    out.push({ date: d.toISOString().slice(0, 10), count: level * 3, level });
  }
  return out;
}

export default function GitHubGraph() {
  const user = site.githubUsername.trim();
  const [days, setDays] = useState<Day[] | null>(null);
  const [total, setTotal] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!user) return;
    fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(user)}?y=last`)
      .then((r) => {
        if (!r.ok) throw new Error("bad response");
        return r.json();
      })
      .then((d: { total?: { lastYear?: number }; contributions: Day[] }) => {
        setDays(d.contributions);
        setTotal(d.total?.lastYear ?? d.contributions.reduce((a, c) => a + c.count, 0));
      })
      .catch(() => setFailed(true));
  }, [user]);

  const shown = useMemo(() => days ?? sampleDays(), [days]);

  const weeks = useMemo(() => {
    const first = new Date(shown[0].date + "T00:00:00");
    const cells: (Day | null)[] = [...Array(first.getDay()).fill(null), ...shown];
    const w: (Day | null)[][] = [];
    for (let i = 0; i < cells.length; i += 7) w.push(cells.slice(i, i + 7));
    return w;
  }, [shown]);

  const labels = useMemo(() => {
    const out: { col: number; label: string }[] = [];
    let last = -1;
    weeks.forEach((week, i) => {
      const d = week.find(Boolean);
      if (!d) return;
      const m = new Date(d.date + "T00:00:00").getMonth();
      if (m !== last) {
        if (i < weeks.length - 2) out.push({ col: i, label: MONTHS[m] });
        last = m;
      }
    });
    return out;
  }, [weeks]);

  const profile = user ? `https://github.com/${user}` : site.links.github;

  return (
    <section className="section github">
      <SectionHead
        title="GitHub"
        right={
          <a className="section-note link" href={profile} target="_blank" rel="noreferrer">
            View profile ↗
          </a>
        }
      />
      <div className="gh-card">
        <div className="gh-scroll">
          <div className="gh-inner" style={{ "--weeks": weeks.length } as React.CSSProperties}>
            <div className="gh-months">
              {labels.map((l) => (
                <span key={l.col} style={{ gridColumn: `${l.col + 1} / span 4` }}>{l.label}</span>
              ))}
            </div>
            <div className="gh-grid">
              {weeks.map((week, wi) =>
                Array.from({ length: 7 }).map((_, di) => {
                  const d = week[di];
                  return (
                    <span
                      key={`${wi}-${di}`}
                      className="gh-cell"
                      style={{
                        gridColumn: wi + 1,
                        gridRow: di + 1,
                        background: d ? COLORS[Math.min(4, d.level)] : "transparent",
                      }}
                      title={d && days ? `${d.count} contributions on ${d.date}` : undefined}
                    />
                  );
                })
              )}
            </div>
          </div>
        </div>
        <div className="gh-foot">
          <span>
            {!user
              ? "Sample graph — add your GitHub username in lib/site.ts"
              : failed
                ? "Couldn’t load contributions right now"
                : total === null
                  ? "Loading contributions…"
                  : `${total.toLocaleString()} contributions in the last year`}
          </span>
          <span className="gh-legend">
            Less
            {COLORS.map((c) => (
              <i key={c} style={{ background: c }} />
            ))}
            More
          </span>
        </div>
      </div>
    </section>
  );
}
