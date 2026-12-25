import type { DomainGroup, RoboticsDomain, RoboticsResource } from '../types/robotics';

export interface DomainAccentStyle {
  slug: DomainGroup;
  label: string;
  dotColor: string;
  leftBorderClass: string;
  subtleBgClass: string;
  badgeTextClass: string;
}

/* Strictly Gold / Bronze / Champagne Spectrum (no blue/purple gradients) */
const DOMAIN_ACCENTS: Record<DomainGroup, DomainAccentStyle> = {
  ground: {
    slug: 'ground',
    label: 'Ground',
    dotColor: '#A78B71',
    leftBorderClass: 'border-l-[3px] border-l-[#73573D] dark:border-l-[#A78B71]',
    subtleBgClass: 'bg-[#A78B71]/[0.05]',
    badgeTextClass: 'text-[#73573D] dark:text-[#E8D5B7]'
  },
  air: {
    slug: 'air',
    label: 'Air',
    dotColor: '#C9B8A0',
    leftBorderClass: 'border-l-[3px] border-l-[#8C6D4F] dark:border-l-[#C9B8A0]',
    subtleBgClass: 'bg-[#C9B8A0]/[0.05]',
    badgeTextClass: 'text-[#5C432C] dark:text-[#C9B8A0]'
  },
  water: {
    slug: 'water',
    label: 'Water',
    dotColor: '#9C836B',
    leftBorderClass: 'border-l-[3px] border-l-[#73573D] dark:border-l-[#A78B71]',
    subtleBgClass: 'bg-[#A78B71]/[0.04]',
    badgeTextClass: 'text-[#73573D] dark:text-[#C9B8A0]'
  },
  space: {
    slug: 'space',
    label: 'Space',
    dotColor: '#E8D5B7',
    leftBorderClass: 'border-l-[3px] border-l-[#5C432C] dark:border-l-[#E8D5B7]',
    subtleBgClass: 'bg-[#E8D5B7]/[0.05]',
    badgeTextClass: 'text-[#5C432C] dark:text-[#E8D5B7]'
  },
  humanoids: {
    slug: 'humanoids',
    label: 'Humanoids',
    dotColor: '#B89778',
    leftBorderClass: 'border-l-[3px] border-l-[#73573D] dark:border-l-[#D4B483]',
    subtleBgClass: 'bg-[#A78B71]/[0.06]',
    badgeTextClass: 'text-[#73573D] dark:text-[#E8D5B7]'
  },
  'core-stack': {
    slug: 'core-stack',
    label: 'Core Stack',
    dotColor: '#A78B71',
    leftBorderClass: 'border-l-[3px] border-l-[#73573D] dark:border-l-[#A78B71]',
    subtleBgClass: 'bg-[#A78B71]/[0.05]',
    badgeTextClass: 'text-[#73573D] dark:text-[#C9B8A0]'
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
