export const CACHE_KEYS = {
  PUBLIC_SETTINGS: "public:settings",
  PUBLIC_TEAM: "public:team",
  PUBLIC_HOME: "public:home",
  PUBLIC_SERVICES: "public:services",
  PUBLIC_PROJECTS: "public:projects",
  PUBLIC_INSIGHTS: "public:insights",
  publicInsight: (slug: string) => `public:insight:${slug}`,
  ADMIN_DASHBOARD: "admin:dashboard",
  adminList: (resource: string) => `admin:list:${resource}`,
} as const;

export const CACHE_TTLS = {
  SETTINGS: 300,
  HOME: 120,
  LIST: 180,
  DETAIL: 180,
  DASHBOARD: 60,
} as const;

/**
 * Returns the exact set of cache keys that must be invalidated when a given
 * resource is created, updated, or deleted.
 */
export function getInvalidationKeysForResource(
  resource: string,
  slug?: string | null,
): string[] {
  const keys = new Set<string>([
    CACHE_KEYS.ADMIN_DASHBOARD,
    CACHE_KEYS.adminList(resource),
  ]);

  switch (resource) {
    case "services":
      keys.add(CACHE_KEYS.PUBLIC_SERVICES);
      keys.add(CACHE_KEYS.PUBLIC_HOME);
      break;
    case "projects":
      keys.add(CACHE_KEYS.PUBLIC_PROJECTS);
      keys.add(CACHE_KEYS.PUBLIC_HOME);
      break;
    case "insights":
      keys.add(CACHE_KEYS.PUBLIC_INSIGHTS);
      if (slug) keys.add(CACHE_KEYS.publicInsight(slug));
      break;
    case "team":
      keys.add(CACHE_KEYS.PUBLIC_TEAM);
      break;
    case "settings":
      keys.add(CACHE_KEYS.PUBLIC_SETTINGS);
      break;
    case "inquiries":
    case "emails":
      keys.add(CACHE_KEYS.adminList("inquiries"));
      keys.add(CACHE_KEYS.adminList("emails"));
      break;
    default:
      break;
  }

  return Array.from(keys);
}
