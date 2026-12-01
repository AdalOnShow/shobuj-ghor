import type { CSSProperties } from "react";
import Reveal from "@/components/Reveal";
import { GreenhouseEffect, HoopHouse } from "@/components/Illustrations";
import { objective, site, whatIs, why } from "@/lib/content";
import { getBuildSteps, getTeam } from "@/lib/data";

const delay = (i: number) => ({ "--d": `${(i % 3) * 80}ms` }) as CSSProperties;

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

export default function Home() {
  const team = getTeam();
  const steps = getBuildSteps();
  const hasBuild = steps.length > 0;

  const nav = [
    { href: "#what", label: "About", wide: true },
    { href: "#why", label: "Why" },
    ...(hasBuild ? [{ href: "#build", label: "Build" }] : []),
    { href: "#team", label: "Team" },
    { href: "#objective", label: "Objective" },
  ];

  return (
    <>
      <Reveal />

      <header className="topbar">
        <div className="topbar-inner">
          <a href="#top" className="brand">
            <span className="brand-mark" aria-hidden="true" />
            {site.name}
          </a>
          <nav aria-label="Sections">
            <ul>
              {nav.map((n) => (
                <li key={n.href} className={"wide" in n ? "nav-wide" : undefined}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <HoopHouse className="hero-art" />
          <div className="wrap hero-wrap">
          <div className="hero-card glass-dark">
            <p className="eyebrow">{site.college}</p>
            <h1>
              {site.name}
              <span className="hero-bn" lang="bn">{site.nameBn}</span>
            </h1>
            <p className="hero-tagline">{site.tagline}</p>
            <p className="hero-meta">
              {site.department} · {site.year}
            </p>
            <div className="hero-actions">
              <a className="btn btn-light" href="#team">Meet the team</a>
              <a className="btn btn-ghost" href="#what">What is a greenhouse?</a>
            </div>
          </div>
          </div>
        </section>

        {/* What is a Greenhouse? */}
        <section id="what" className="section">
          <div className="wrap split">
            <div data-reveal>
              <p className="kicker">01 — The idea</p>
              <h2>{whatIs.title}</h2>
              <p className="lead">{whatIs.body}</p>
            </div>
            <figure className="diagram" data-reveal style={delay(1)}>
              <GreenhouseEffect className="diagram-svg" />
            </figure>
          </div>
        </section>

        {/* Why Do We Make a Greenhouse? */}
        <section id="why" className="section section-tint">
          <div className="wrap">
            <div data-reveal>
              <p className="kicker">02 — The reasons</p>
              <h2>{why.title}</h2>
            </div>
            <ol className="reasons">
              {why.reasons.map((r, i) => (
                <li key={r.title} className="reason" data-reveal style={delay(i)}>
                  <span className="reason-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* How We Built It: shown only once real steps exist in data/build.json */}
        {hasBuild && (
          <section id="build" className="section">
            <div className="wrap">
              <div data-reveal>
                <p className="kicker">03 — The process</p>
                <h2>How We Built It</h2>
              </div>
              <ol className="steps">
                {steps.map((s, i) => (
                  <li key={s.title} className="step" data-reveal>
                    {s.photo && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={s.photo} alt={s.title} loading="lazy" decoding="async" />
                    )}
                    <div className="step-text">
                      <span className="step-num">Step {i + 1}</span>
                      <h3>{s.title}</h3>
                      <p>{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* Our Team */}
        <section id="team" className="section">
          <div className="wrap">
            <div data-reveal>
              <p className="kicker">{hasBuild ? "04" : "03"} — The people</p>
              <h2>Our Team</h2>
              <p className="team-hint">Swipe to meet everyone <span aria-hidden="true">&rarr;</span></p>
            </div>
            <ul className="team">
              {team.map((m, i) => (
                <li key={m.roll} className="member" data-reveal style={delay(i)}>
                  <div className="member-photo-wrap">
                    {m.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        className="member-photo"
                        src={m.photo}
                        alt={m.name}
                        width={480}
                        height={480}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="member-photo member-initials" aria-hidden="true">
                        {initials(m.name)}
                      </div>
                    )}
                  </div>
                  <p className="member-name">{m.name}</p>
                  <p className="member-roll">Roll {m.roll}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Objective */}
        <section id="objective" className="objective">
          <HoopHouse className="objective-art" />
          <div className="wrap">
            <div className="objective-card glass-dark" data-reveal>
              <p className="kicker kicker-light">
                {objective.title} · <span lang="bn">{objective.titleBn}</span>
              </p>
              <p className="objective-text" lang="bn">{objective.bodyBn}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <p className="footer-brand">
            {site.name} <span lang="bn">{site.nameBn}</span>
          </p>
          <p>{site.college}</p>
          <p>
            {site.department} · {site.year}
          </p>
        </div>
      </footer>
    </>
  );
}
