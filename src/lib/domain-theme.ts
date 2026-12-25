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
    dotColor: '#20659E',
    leftBorderClass: '',
    subtleBgClass: 'bg-[#EDF0F1] dark:bg-[#2B3236]',
    badgeTextClass: 'text-[#20659E] dark:text-[#8BC8F5]'
  },
  air: {
    slug: 'air',
    label: 'Aerial & UAVs',
    dotColor: '#20659E',
    leftBorderClass: '',
    subtleBgClass: 'bg-[#EDF0F1] dark:bg-[#2B3236]',
    badgeTextClass: 'text-[#20659E] dark:text-[#8BC8F5]'
  },
  water: {
    slug: 'water',
    label: 'Water',
    dotColor: '#123E65',
    leftBorderClass: '',
    subtleBgClass: 'bg-[#EDF0F1] dark:bg-[#2B3236]',
    badgeTextClass: 'text-[#20659E] dark:text-[#8BC8F5]'
  },
  space: {
    slug: 'space',
    label: 'Space',
    dotColor: '#C46C5A',
    leftBorderClass: '',
    subtleBgClass: 'bg-[#EDF0F1] dark:bg-[#2B3236]',
    badgeTextClass: 'text-[#A84F3D] dark:text-[#D7998D]'
  },
  humanoids: {
    slug: 'humanoids',
    label: 'Humanoids',
    dotColor: '#C46C5A',
    leftBorderClass: '',
    subtleBgClass: 'bg-[#EDF0F1] dark:bg-[#2B3236]',
    badgeTextClass: 'text-[#A84F3D] dark:text-[#D7998D]'
  },
  'core-stack': {
    slug: 'core-stack',
    label: 'Aerial Core Stack',
    dotColor: '#20659E',
    leftBorderClass: '',
    subtleBgClass: 'bg-[#EDF0F1] dark:bg-[#2B3236]',
    badgeTextClass: 'text-[#20659E] dark:text-[#8BC8F5]'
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
