export type BadgeCategory = "marketing" | "compliance" | "feature" | "system";
export type BadgeStatus = "approved" | "deprecated" | "draft";

export interface BadgeStyle {
  id: string;
  label: string;
  category: BadgeCategory;
  status: BadgeStatus;
  tone: string;
  foreground: string;
  background: string;
  border: string;
  usage: string;
  do: string[];
  dont: string[];
}

export interface RegistrySummary {
  total: number;
  approved: number;
  deprecated: number;
  draft: number;
  categories: Record<BadgeCategory, number>;
}

const categories: BadgeCategory[] = ["marketing", "compliance", "feature", "system"];
const statuses: BadgeStatus[] = ["approved", "deprecated", "draft"];
const hexColor = /^#[0-9A-Fa-f]{6}$/;
const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateBadges(badges: BadgeStyle[]): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();

  badges.forEach((badge, index) => {
    const prefix = `badges[${index}]`;
    if (!idPattern.test(badge.id)) {
      errors.push(`${prefix}.id must be lowercase kebab-case`);
    }
    if (seen.has(badge.id)) {
      errors.push(`${prefix}.id duplicates "${badge.id}"`);
    }
    seen.add(badge.id);
    if (!badge.label.trim()) {
      errors.push(`${prefix}.label is required`);
    }
    if (!categories.includes(badge.category)) {
      errors.push(`${prefix}.category must be one of ${categories.join(", ")}`);
    }
    if (!statuses.includes(badge.status)) {
      errors.push(`${prefix}.status must be one of ${statuses.join(", ")}`);
    }
    for (const field of ["foreground", "background", "border"] as const) {
      if (!hexColor.test(badge[field])) {
        errors.push(`${prefix}.${field} must be a six-digit hex color`);
      }
    }
    if (!badge.usage.trim()) {
      errors.push(`${prefix}.usage is required`);
    }
    if (badge.do.length === 0 || badge.dont.length === 0) {
      errors.push(`${prefix} must include at least one do and one don't guideline`);
    }
  });

  return errors;
}

export function summarizeRegistry(badges: BadgeStyle[]): RegistrySummary {
  return badges.reduce<RegistrySummary>(
    (summary, badge) => {
      summary.total += 1;
      summary[badge.status] += 1;
      summary.categories[badge.category] += 1;
      return summary;
    },
    {
      total: 0,
      approved: 0,
      deprecated: 0,
      draft: 0,
      categories: { marketing: 0, compliance: 0, feature: 0, system: 0 }
    }
  );
}

export function filterBadges(
  badges: BadgeStyle[],
  query: string,
  category: BadgeCategory | "all" = "all"
): BadgeStyle[] {
  const normalized = query.trim().toLowerCase();
  return badges.filter((badge) => {
    const categoryMatches = category === "all" || badge.category === category;
    const textMatches =
      normalized.length === 0 ||
      [badge.id, badge.label, badge.tone, badge.usage].some((value) =>
        value.toLowerCase().includes(normalized)
      );
    return categoryMatches && textMatches;
  });
}

export function badgeToCssToken(badge: BadgeStyle): string {
  return [
    `--badge-${badge.id}-fg: ${badge.foreground};`,
    `--badge-${badge.id}-bg: ${badge.background};`,
    `--badge-${badge.id}-border: ${badge.border};`
  ].join("\n");
}
