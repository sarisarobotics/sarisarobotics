import type { DomainGroup, RoboticsDomain, RoboticsResource } from '../types/robotics';

export interface DomainAccentStyle {
  slug: DomainGroup;
  label: string;
  dotColor: string;
  leftBorderClass: string;
  subtleBgClass: string;
  badgeTextClass: string;
}

const DOMAIN_ACCENTS: Record<DomainGroup, DomainAccentStyle> = {
  ground: {
    slug: 'ground',
    label: 'Ground',
    dotColor: '#65A30D',
    leftBorderClass: 'border-l-[3px] border-l-[#65A30D] dark:border-l-[#84CC16]',
    subtleBgClass: 'bg-[#65A30D]/[0.05]',
    badgeTextClass: 'text-[#3F6212] dark:text-[#BEF264]'
  },
  air: {
    slug: 'air',
    label: 'Air',
    dotColor: '#06B6D4',
    leftBorderClass: 'border-l-[3px] border-l-[#0891B2] dark:border-l-[#22D3EE]',
    subtleBgClass: 'bg-[#06B6D4]/[0.05]',
    badgeTextClass: 'text-[#155E75] dark:text-[#67E8F9]'
  },
  water: {
    slug: 'water',
    label: 'Water',
    dotColor: '#14B8A6',
    leftBorderClass: 'border-l-[3px] border-l-[#0D9488] dark:border-l-[#2DD4BF]',
    subtleBgClass: 'bg-[#14B8A6]/[0.05]',
    badgeTextClass: 'text-[#115E59] dark:text-[#5EEAD4]'
  },
  space: {
    slug: 'space',
    label: 'Space',
    dotColor: '#8B5CF6',
    leftBorderClass: 'border-l-[3px] border-l-[#7C3AED] dark:border-l-[#A78BFA]',
    subtleBgClass: 'bg-[#8B5CF6]/[0.06]',
    badgeTextClass: 'text-[#5B21B6] dark:text-[#DDD6FE]'
  },
  humanoids: {
    slug: 'humanoids',
    label: 'Humanoids',
    dotColor: '#F59E0B',
    leftBorderClass: 'border-l-[3px] border-l-[#D97706] dark:border-l-[#FBBF24]',
    subtleBgClass: 'bg-[#F59E0B]/[0.05]',
    badgeTextClass: 'text-[#92400E] dark:text-[#FDE68A]'
  },
  'core-stack': {
    slug: 'core-stack',
    label: 'Core Stack',
    dotColor: '#3B82F6',
    leftBorderClass: 'border-l-[3px] border-l-[#2563EB] dark:border-l-[#60A5FA]',
    subtleBgClass: 'bg-[#3B82F6]/[0.04]',
    badgeTextClass: 'text-[#1D4ED8] dark:text-[#93C5FD]'
  }
};

export function inferDomainGroup(primaryDomain: RoboticsDomain, explicit?: DomainGroup): DomainGroup {
  if (explicit) return explicit;
  if (primaryDomain === 'mobile_robotics' || primaryDomain === 'autonomous_ground_vehicles' || primaryDomain === 'agricultural_robotics') {
    return 'ground';
  }
  if (primaryDomain === 'aerial_robotics' || primaryDomain === 'swarm_robotics') {
    return 'air';
  }
  if (primaryDomain === 'underwater_robotics') return 'water';
  if (primaryDomain === 'space_robotics') return 'space';
  if (primaryDomain === 'humanoids') return 'humanoids';
  return 'core-stack';
}

export function getDomainAccent(
  resourceOrSlug: Pick<RoboticsResource, 'primary_domain' | 'domain_group'> | DomainGroup
): DomainAccentStyle {
  if (typeof resourceOrSlug === 'string') {
    return DOMAIN_ACCENTS[resourceOrSlug] ?? DOMAIN_ACCENTS['core-stack'];
  }
  const group = inferDomainGroup(resourceOrSlug.primary_domain, resourceOrSlug.domain_group);
  return DOMAIN_ACCENTS[group] ?? DOMAIN_ACCENTS['core-stack'];
}
