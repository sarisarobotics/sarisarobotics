import type { DomainGroup, RoboticsDomain, RoboticsResource } from '../types/robotics';

export interface DomainAccentStyle {
  slug: DomainGroup;
  label: string;
  dotColor: string;
  leftBorderClass: string;
  subtleBgClass: string;
  badgeTextClass: string;
}

/* Native macOS Semantic Accents (#007AFF Blue, #34C759 Green, #FF9500 Amber, #5856D6 Indigo, 1px hairline rule) */
const DOMAIN_ACCENTS: Record<DomainGroup, DomainAccentStyle> = {
  ground: {
    slug: 'ground',
    label: 'Ground',
    dotColor: '#34C759',
    leftBorderClass: '',
    subtleBgClass: 'bg-[#34C759]/[0.05]',
    badgeTextClass: 'text-[#157830] dark:text-[#4ADE80]'
  },
  air: {
    slug: 'air',
    label: 'Air',
    dotColor: '#007AFF',
    leftBorderClass: '',
    subtleBgClass: 'bg-[#007AFF]/[0.05]',
    badgeTextClass: 'text-[#005BBF] dark:text-[#5CB0FF]'
  },
  water: {
    slug: 'water',
    label: 'Water',
    dotColor: '#0EA5E9',
    leftBorderClass: '',
    subtleBgClass: 'bg-[#0EA5E9]/[0.05]',
    badgeTextClass: 'text-[#0369A1] dark:text-[#38BDF8]'
  },
  space: {
    slug: 'space',
    label: 'Space',
    dotColor: '#5856D6',
    leftBorderClass: '',
    subtleBgClass: 'bg-[#5856D6]/[0.05]',
    badgeTextClass: 'text-[#4340B3] dark:text-[#8E8DF0]'
  },
  humanoids: {
    slug: 'humanoids',
    label: 'Humanoids',
    dotColor: '#FF9500',
    leftBorderClass: '',
    subtleBgClass: 'bg-[#FF9500]/[0.05]',
    badgeTextClass: 'text-[#9A5B00] dark:text-[#FFB340]'
  },
  'core-stack': {
    slug: 'core-stack',
    label: 'Core Stack',
    dotColor: '#007AFF',
    leftBorderClass: '',
    subtleBgClass: 'bg-[#007AFF]/[0.05]',
    badgeTextClass: 'text-[#005BBF] dark:text-[#5CB0FF]'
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
