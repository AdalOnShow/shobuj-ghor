"use client";

import { useRef, useState } from "react";
import type { Member } from "@/lib/data";

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

/**
 * Mobile: 3D carousel — one big card on top, two smaller cards below on the
 * sides. Swipe (or the arrows) brings a side card up to the top.
 * Desktop (480px and up): the same list renders as a plain grid (see CSS).
 */
export default function TeamCarousel({ members }: { members: Member[] }) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const n = members.length;
  if (n === 0) return null;

  const prev = (index - 1 + n) % n;
  const next = (index + 1) % n;
  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + n) % n);

  return (
    <div
      className="team-carousel"
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (dx < -50) go(1);
        else if (dx > 50) go(-1);
        touchX.current = null;
      }}
    >
      <ul className="team">
        {members.map((m, i) => {
          const pos =
            i === index ? "is-active" : i === prev ? "is-prev" : i === next ? "is-next" : "is-rest";
          return (
            <li key={m.roll} className={`member ${pos}`}>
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
                {m.core ? <span className="member-core-badge">Core</span> : null}
              </div>
              <p className="member-name">{m.name}</p>
              <p className="member-roll">Roll {m.roll}</p>
            </li>
          );
        })}
      </ul>
      <div className="team-nav">
        <button
          type="button"
          className="team-nav-btn"
          onClick={() => go(-1)}
          aria-label="Previous teammate"
        >
          ‹
        </button>
        <span className="team-nav-count" aria-live="polite">
          {index + 1} / {n}
        </span>
        <button
          type="button"
          className="team-nav-btn"
          onClick={() => go(1)}
          aria-label="Next teammate"
        >
          ›
        </button>
      </div>
    </div>
  );
}
