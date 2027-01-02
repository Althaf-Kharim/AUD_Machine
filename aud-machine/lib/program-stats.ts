// Verified program metrics computed directly from lib/curriculum.ts
// and published CBSE Circular Skill-13/2026 guidelines.
// Zero invented numbers, student counts, partner counts, awards, or pricing.
import { bands } from "./curriculum";

export type BandStat = {
  id: string;
  label: string;
  name: string;
  projectCount: number;
};

export type SubjectStat = {
  subject: "Science" | "Technology" | "Engineering" | "Mathematics";
  count: number;
  percent: number;
  barClass: string;
};

const SUBJECT_BAR_CLASSES: Record<SubjectStat["subject"], string> = {
  Science: "bg-navy",
  Technology: "bg-steel",
  Engineering: "bg-lime",
  Mathematics: "bg-coral",
};

export function getCurriculumStats() {
  const bandStats: BandStat[] = bands.map((b) => ({
    id: b.id,
    label: b.label,
    name: b.name,
    projectCount: b.projects.length,
  }));

  const totalProjects = bandStats.reduce((sum, b) => sum + b.projectCount, 0);
  const maxBandProjects = Math.max(...bandStats.map((b) => b.projectCount), 1);

  const subjectCounts: Record<SubjectStat["subject"], number> = {
    Science: 0,
    Technology: 0,
    Engineering: 0,
    Mathematics: 0,
  };

  const sdgSet = new Set<number>();
  let cgProjectCount = 0;

  for (const band of bands) {
    for (const p of band.projects) {
      for (const s of p.stem) {
        if (s in subjectCounts) {
          subjectCounts[s as SubjectStat["subject"]] += 1;
        }
      }
      if (p.goals.startsWith("SDG ")) {
        const nums = p.goals
          .replace("SDG ", "")
          .split(",")
          .map((n) => Number.parseInt(n.trim(), 10))
          .filter((n) => Number.isFinite(n));
        for (const n of nums) sdgSet.add(n);
      } else if (p.goals.startsWith("CG:")) {
        cgProjectCount += 1;
      }
    }
  }

  const subjects: SubjectStat[] = (
    ["Science", "Technology", "Engineering", "Mathematics"] as const
  ).map((subject) => ({
    subject,
    count: subjectCounts[subject],
    percent: Math.round((subjectCounts[subject] / totalProjects) * 100),
    barClass: SUBJECT_BAR_CLASSES[subject],
  }));

  return {
    totalProjects,
    maxBandProjects,
    gradeBandCount: bands.length,
    bandStats,
    subjects,
    uniqueSdgs: Array.from(sdgSet).sort((a, b) => a - b),
    cgProjectCount,
  };
}

// Verified structural facts (from AUD-MASTER-BRIEF.md & CBSE Circular Skill-13/2026)
export const verifiedHighlights = [
  { value: "4", label: "School lab models", detail: "CSL, ATL, STEM & Robotics, Makerspace" },
  { value: "8", label: "CSL lab stations", detail: "Circuits, 3D printing, code, mechanics & more" },
  { value: "5E", label: "Lesson method", detail: "Engage, Explore, Explain, Elaborate, Evaluate" },
  { value: "110 hrs", label: "CBSE CSL target/yr", detail: "Classes VI–X (Skill-13/2026 guideline)" },
] as const;
