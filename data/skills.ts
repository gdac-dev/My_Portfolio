// Technical skills, shown as logo tiles in 4 groups, each with a level.
// Levels (from the former percentages): expert >= 85%, advanced 75-84%, familiar < 75%.

export type SkillLevel = "expert" | "advanced" | "familiar";
export type SkillGroup = "frontend" | "backend" | "business" | "cloud";

export interface Skill {
  name: string;
  group: SkillGroup;
  level: SkillLevel;
}

export const skillGroups: SkillGroup[] = ["frontend", "backend", "business", "cloud"];
export const skillLevels: SkillLevel[] = ["expert", "advanced", "familiar"];

export const skills: Skill[] = [
  // Frontend
  { name: "HTML5", group: "frontend", level: "expert" },
  { name: "CSS", group: "frontend", level: "expert" },
  { name: "React", group: "frontend", level: "expert" },
  { name: "Next.js", group: "frontend", level: "expert" },
  { name: "Tailwind CSS", group: "frontend", level: "expert" },
  { name: "TypeScript", group: "frontend", level: "advanced" },

  // Backend & databases
  { name: "Node.js", group: "backend", level: "advanced" },
  { name: "Python", group: "backend", level: "advanced" },
  { name: "Django", group: "backend", level: "advanced" },
  { name: "PHP", group: "backend", level: "advanced" },
  { name: "Laravel", group: "backend", level: "advanced" },
  { name: "PostgreSQL", group: "backend", level: "advanced" },
  { name: "MySQL", group: "backend", level: "advanced" },

  // ERP, CMS & data
  { name: "Odoo", group: "business", level: "expert" },
  { name: "WordPress", group: "business", level: "advanced" },
  { name: "Power BI", group: "business", level: "familiar" },

  // Cloud & tools
  { name: "Git", group: "cloud", level: "expert" },
  { name: "GitHub", group: "cloud", level: "expert" },
  { name: "Jira", group: "cloud", level: "familiar" },
  { name: "Docker", group: "cloud", level: "familiar" },
  { name: "DigitalOcean", group: "cloud", level: "familiar" },
  { name: "Google Cloud", group: "cloud", level: "familiar" },
  { name: "AWS", group: "cloud", level: "familiar" },
];
