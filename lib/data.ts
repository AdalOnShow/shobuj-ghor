// Build-time data loading. Runs only during `next build` / `next dev` (server side).
import { existsSync } from "node:fs";
import path from "node:path";
import teamData from "@/data/team.json";
import buildData from "@/data/build.json";

export type Member = { name: string; roll: string; photo: string | null; core?: boolean };
export type BuildStep = { title: string; body: string; photo: string | null };

const publicDir = path.join(process.cwd(), "public");

/** Returns the public URL of an optimized photo, or null if it hasn't been added yet. */
function photoUrl(folder: string, name: string): string | null {
  const rel = `${folder}/${name}.webp`;
  return existsSync(path.join(publicDir, rel)) ? `/${rel}` : null;
}

type RawMember = { name: string; roll: string; photo?: string; core?: boolean };

/** `photo` in team.json is optional; without it the photo file is expected to be named by roll. */
export function getTeam(): Member[] {
  return (teamData as RawMember[]).map((m) => ({
    name: m.name,
    roll: m.roll,
    photo: photoUrl("team", stripExt(m.photo ?? m.roll)),
    core: m.core ?? false,
  }));
}

const stripExt = (file: string) => file.replace(/\.[a-z0-9]+$/i, "");

type RawStep = { title: string; body: string; photo?: string };

export function getBuildSteps(): BuildStep[] {
  return (buildData.steps as RawStep[]).map((s) => ({
    title: s.title,
    body: s.body,
    photo: s.photo ? photoUrl("build", stripExt(s.photo)) : null,
  }));
}
