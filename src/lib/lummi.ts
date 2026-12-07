export interface TemplateMediaMap {
  heroCenterpiece: string;
  splitFeaturePhoto: string;
  solutionsPerfBg: string;
  process1: string;
  process2: string;
  process3: string;
  operationsBanner: string;
  case1: string;
  case2: string;
  case3: string;
  bentoLeftTall: string;
  bentoRightTop: string;
  team1: string;
  team2: string;
  team3: string;
  team4: string;
  team5: string;
  companyHero: string;
  leadershipHero: string;
  careersBanner: string;
  insight1: string;
  insight2: string;
  insight3: string;
  avatar1: string;
  avatar2: string;
  avatar3: string;
  [key: string]: string;
}

export const ORIGINAL_TEMPLATE_MEDIA: TemplateMediaMap = {
  heroCenterpiece: "/images/cargonic/hero-airplane.webp",
  splitFeaturePhoto: "/images/cargonic/split-feature.webp",
  solutionsPerfBg: "/images/cargonic/solutions-perf-bg.webp",
  process1: "/images/cargonic/process-1.webp",
  process2: "/images/cargonic/process-2.webp",
  process3: "/images/cargonic/process-3.webp",
  operationsBanner: "/images/cargonic/operations-banner.webp",
  case1: "/images/cargonic/case-1-rail.webp",
  case2: "/images/cargonic/case-2-project.webp",
  case3: "/images/cargonic/case-3-fulfillment.webp",
  bentoLeftTall: "/images/cargonic/bento-left-tall.webp",
  bentoRightTop: "/images/cargonic/bento-right-top.webp",
  team1: "/images/cargonic/team-1.webp",
  team2: "/images/cargonic/team-2.webp",
  team3: "/images/cargonic/team-3.webp",
  team4: "/images/cargonic/team-4.webp",
  team5: "/images/cargonic/team-5.webp",
  companyHero: "/images/cargonic/company-hero.webp",
  leadershipHero: "/images/cargonic/leadership-hero.webp",
  careersBanner: "/images/cargonic/careers-banner.webp",
  insight1: "/images/cargonic/insight-1.webp",
  insight2: "/images/cargonic/insight-2.webp",
  insight3: "/images/cargonic/insight-3.webp",
  avatar1: "/images/cargonic/avatar-1.webp",
  avatar2: "/images/cargonic/avatar-2.webp",
  avatar3: "/images/cargonic/avatar-3.webp",
};

export async function resolveLummiMedia(): Promise<Record<string, string>> {
  return { ...ORIGINAL_TEMPLATE_MEDIA };
}
