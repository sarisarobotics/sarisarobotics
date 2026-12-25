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
    dotColor: '#34C759',
    leftBorderClass: '',
    subtleBgClass: 'bg-[#34C759]/10 dark:bg-[#34C759]/15',
    badgeTextClass: 'text-[#15803D] dark:text-[#6EE7B7]'
  },
  air: {
    slug: 'air',
    label: 'Aerial & UAVs',
    dotColor: '#007AFF',
    leftBorderClass: '',
    subtleBgClass: 'bg-[#007AFF]/10 dark:bg-[#0A84FF]/15',
    badgeTextClass: 'text-[#005BBF] dark:text-[#5CB0FF]'
  },
  water: {
    slug: 'water',
    label: 'Water',
    dotColor: '#14B8A6',
    leftBorderClass: '',
    subtleBgClass: 'bg-[#14B8A6]/10 dark:bg-[#2DD4BF]/15',
    badgeTextClass: 'text-[#0F766E] dark:text-[#5EEAD4]'
  },
  space: {
    slug: 'space',
    label: 'Space',
    dotColor: '#5856D6',
    leftBorderClass: '',
    subtleBgClass: 'bg-[#5856D6]/10 dark:bg-[#818CF8]/15',
    badgeTextClass: 'text-[#4338CA] dark:text-[#A5B4FC]'
  },
  humanoids: {
    slug: 'humanoids',
    label: 'Humanoids',
    dotColor: '#FF9500',
    leftBorderClass: '',
    subtleBgClass: 'bg-[#FF9500]/12 dark:bg-[#FF9F0A]/15',
    badgeTextClass: 'text-[#B45309] dark:text-[#FBBF24]'
  },
  'core-stack': {
    slug: 'core-stack',
    label: 'Core Stack',
    dotColor: '#007AFF',
    leftBorderClass: '',
    subtleBgClass: 'bg-black/[0.04] dark:bg-white/[0.08]',
    badgeTextClass: 'text-[#005BBF] dark:text-[#5CB0FF]'
  }
};

export function inferDomainGroup(primaryDomain: RoboticsDomain, explicit?: DomainGroup): DomainGroup {
  if (explicit) return explicit;
  if (
    primaryDomain === 'mobile_robotics' ||
    primaryDomain === 'autonomous_ground_vehicles' ||
    primaryDomain === 'agricultural_robotics'
  ) {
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
