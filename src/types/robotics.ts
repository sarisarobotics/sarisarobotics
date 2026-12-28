export type ResourceType =
  | 'project'
  | 'software'
  | 'framework'
  | 'library'
  | 'simulator'
  | 'hardware'
  | 'sensor'
  | 'dataset'
  | 'research_paper'
  | 'tutorial'
  | 'course'
  | 'documentation'
  | 'engineering_tool';

export type RoboticsDomain =
  | 'mobile_robotics'
  | 'autonomous_ground_vehicles'
  | 'manipulators'
  | 'humanoids'
  | 'aerial_robotics'
  | 'swarm_robotics'
  | 'underwater_robotics'
  | 'agricultural_robotics'
  | 'industrial_robotics'
  | 'space_robotics'
  | 'simulation'
  | 'ai_perception'
  | 'hardware_sensors'
  | 'datasets_research'
  | 'learning_guides'
  | 'middleware';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced' | 'research';

export type PublicationStatus = 'draft' | 'pending_review' | 'published' | 'archived';

export type LicenseVerificationStatus =
  | 'verified_osi'
  | 'verified_open_content'
  | 'verified_non_commercial_or_custom'
  | 'unverified_no_license'
  | 'unverified_pending';

export type LicenseScope = 'single' | 'per_package' | 'per_model';

export interface LicenseBreakdown {
  code?: string | null;
  runtime?: string | null;
  weights?: string | null;
  data?: string | null;
}

export type RosSupportTier =
  | 'official'
  | 'community_port'
  | 'ros1_only'
  | 'bridge'
  | 'not_applicable';

export type VerificationMethod = 'automated_check' | 'human_verified';

export type DomainGroup = 'ground' | 'air' | 'water' | 'space' | 'humanoids' | 'core-stack';

export type AudienceMode = 'learning_path' | 'production_ref' | 'both';

export type VerificationTier = 'audited_deployment' | 'vendor_claim' | 'academic_benchmark' | 'upstream_verified';

export type MaintenanceStatus = 'active' | 'maintained' | 'archived' | 'unknown';

export type SubmissionStatus = 'pending' | 'approved' | 'rejected' | 'needs_info';

export type AdminRole = 'super_admin' | 'editor' | 'moderator';

export interface CategoryRecord {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  sort_order: number;
}

export interface TagRecord {
  id: string;
  slug: string;
  name: string;
  category_hint?: string | null;
}

export interface RoboticsResource {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  full_description: string;
  what_it_does: string | null;
  main_features: string[];
  resource_type: ResourceType;
  primary_domain: RoboticsDomain;
  secondary_domains: RoboticsDomain[];
  categories: string[];
  tags: string[];
  source_url: string;
  github_url: string | null;
  github_owner: string | null;
  github_repo: string | null;
  documentation_url: string | null;
  demo_url: string | null;
  programming_languages: string[];
  frameworks: string[];
  dependencies: string[];
  supported_ros_distributions: string[];
  simulators: string[];
  supported_platforms: string[];
  supported_operating_systems: string[];
  hardware_requirements: string[];
  installation_notes: string | null;
  difficulty_level: DifficultyLevel;
  license_name: string | null;
  license_spdx: string | null;
  license_url: string | null;
  license_verification_status: LicenseVerificationStatus;
  license_scope?: LicenseScope | null;
  license_breakdown?: LicenseBreakdown | null;
  license_notes: string | null;
  publisher_name?: string | null;
  publisher_url?: string | null;
  ros_support_tier?: RosSupportTier | null;
  ros_evidence_url?: string | null;
  verification_method?: VerificationMethod | null;
  human_verified_at?: string | null;
  domain_group?: DomainGroup;
  audience_mode?: AudienceMode;
  verification_tier?: VerificationTier;
  repository_stars: number | null;
  repository_forks: number | null;
  repository_open_issues: number | null;
  latest_repository_update: string | null;
  maintenance_status: MaintenanceStatus;
  metadata_checked_at: string | null;
  last_verified_at: string | null;
  publication_status: PublicationStatus;
  featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface CuratedCollection {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  editorial_intro: string;
  target_audience: string;
  featured: boolean;
  publication_status: PublicationStatus;
  resource_slugs: string[];
  curator_notes?: Record<string, string>;
  created_at: string;
  updated_at: string;
}

export interface LearningPath {
  id: string;
  slug: string;
  title: string;
  description: string;
  target_audience: string;
  difficulty_level: DifficultyLevel;
  estimated_hours: number;
  outcomes: string[];
  featured: boolean;
  publication_status: PublicationStatus;
  guide_slugs: string[];
  recommended_resource_slugs: string[];
  capstone?: {
    title: string;
    deliverable: string;
    verification_criteria: string[];
  };
}

export interface ArchitectureLayerSpec {
  layer: string;
  role: string;
  interfaces: string;
  resource_slugs: string[];
}

export interface ReferenceArchitecture {
  slug: string;
  code: string;
  title: string;
  domain: RoboticsDomain;
  summary: string;
  ros_distro: string;
  frame_chain: string;
  compute_profile: string;
  layers: ArchitectureLayerSpec[];
  reproducible_steps: string[];
  workbench_tool_href: string;
  workbench_tool_label: string;
  compare_slugs: string[];
}

export interface EngineeringCaseStudy {
  slug: string;
  code: string;
  title: string;
  domain: RoboticsDomain;
  kind?: 'mission_case_study' | 'architecture_note';
  evidence_badge?: string;
  organization?: string;
  contribution?: string;
  architecture_stages?: Array<{ stage: string; detail: string }>;
  evidence_note?: string;
  symptom: string;
  root_cause: string;
  resolution_steps: string[];
  metrics_verified: string;
  related_resource_slugs: string[];
  workbench_tool_href: string;
  workbench_tool_label: string;
  last_verified_at: string;
}

export interface EngineeringGuide {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content_markdown: string;
  domain: RoboticsDomain;
  difficulty_level: DifficultyLevel;
  estimated_minutes: number;
  learning_path_slug: string | null;
  step_order: number;
  prerequisites: string[];
  related_resource_slugs: string[];
  publication_status: PublicationStatus;
  last_verified_at: string | null;
  updated_at: string;
}

export interface ResourceSubmission {
  id?: string;
  resource_name: string;
  resource_url: string;
  github_url: string | null;
  resource_type: ResourceType;
  primary_domain: RoboticsDomain;
  description: string;
  documentation_url: string | null;
  suggested_tags: string[];
  submitter_name: string;
  submitter_email: string;
  submitter_user_id?: string | null;
  submitter_affiliation?: string | null;
  submitter_notes?: string | null;
  review_status?: SubmissionStatus;
  reviewer_notes?: string | null;
  created_at?: string;
}

export interface GitHubImportDraft {
  full_name: string;
  owner: string;
  repo: string;
  title: string;
  slug: string;
  short_description: string;
  source_url: string;
  github_url: string;
  documentation_url: string | null;
  programming_languages: string[];
  tags: string[];
  license_name: string | null;
  license_spdx: string | null;
  license_url: string | null;
  license_verification_status: LicenseVerificationStatus;
  license_notes: string;
  repository_stars: number;
  repository_forks: number;
  repository_open_issues: number;
  latest_repository_update: string;
  maintenance_status: MaintenanceStatus;
  metadata_checked_at: string;
  cached: boolean;
  readme_excerpt?: string | null;
}

export type SortOption =
  | 'relevant'
  | 'recently_added'
  | 'recently_updated'
  | 'most_stars'
  | 'alphabetical';

export interface SearchFilters {
  query?: string;
  resourceType?: ResourceType | '';
  domain?: RoboticsDomain | '';
  category?: string;
  language?: string;
  framework?: string;
  rosDistro?: string;
  simulator?: string;
  hardware?: string;
  operatingSystem?: string;
  difficulty?: DifficultyLevel | '';
  licenseStatus?: LicenseVerificationStatus | '';
  licenseSpdx?: string;
  maintenanceStatus?: MaintenanceStatus | '';
  updatedAfter?: string;
  tag?: string;
  sort?: SortOption;
}

// Phase 4: Community Accounts, Bookmarks & Personal Collections
export interface DeveloperProfile {
  id: string;
  email?: string | null;
  username: string | null;
  display_name: string | null;
  avatar_url?: string | null;
  headline: string | null;
  bio: string | null;
  robotics_focus: string[];
  github_handle: string | null;
  website_url: string | null;
  location: string | null;
  is_public: boolean;
  created_at?: string;
}

export interface BookmarkEntry {
  resourceSlug: string;
  resourceId?: string;
  notes?: string;
  savedAt: string;
  storage: 'cloud' | 'local';
}

export interface PersonalCollection {
  id: string;
  slug: string;
  title: string;
  description: string;
  is_public: boolean;
  resource_slugs: string[];
  storage: 'cloud' | 'local';
  updated_at: string;
}

// Phase 5: Intelligent Discovery
export interface ParsedNaturalQuery {
  rawQuery: string;
  extractedFilters: SearchFilters;
  inferredReasons: string[];
  residualTerms: string[];
}

export type StackLayerKey =
  | 'middleware_control'
  | 'autonomy_planning'
  | 'perception_slam'
  | 'simulation'
  | 'hardware_drivers'
  | 'learning_docs';

export interface CompatibilityLayerResult {
  layer: StackLayerKey;
  label: string;
  recommendations: Array<{
    resource: RoboticsResource;
    fitReasons: string[];
    caveats: string[];
  }>;
}

export interface CompatibleStackPlan {
  targetSystem: string;
  rosDistro: string;
  simulator: string;
  computeTarget: string;
  requireOsiLicense: boolean;
  layers: CompatibilityLayerResult[];
  globalCaveats: string[];
}

export interface GeneratedExplanation {
  sourceLabel: 'Generated Engineering Summary (derived from verified metadata)';
  mode: 'deterministic' | 'llm_edge';
  bestFor: string;
  pairingStack: string[];
  integrationCaveats: string[];
  firstStep: string;
}

export interface GeneratedRoadmapPhase {
  phaseNumber: number;
  title: string;
  weeksLabel: string;
  milestone: string;
  guides: EngineeringGuide[];
  resources: RoboticsResource[];
}

export interface GeneratedRoadmap {
  sourceLabel: 'Generated Learning Roadmap (combining verified SARISA guides & upstream resources)';
  persona: string;
  goal: string;
  weeklyHours: number;
  totalEstimatedWeeks: number;
  phases: GeneratedRoadmapPhase[];
}

export const RESOURCE_TYPE_LABELS: Record<ResourceType, string> = {
  project: 'Project',
  software: 'Software',
  framework: 'Framework',
  library: 'Library',
  simulator: 'Simulator',
  hardware: 'Hardware',
  sensor: 'Sensor',
  dataset: 'Dataset',
  research_paper: 'Research Paper',
  tutorial: 'Tutorial',
  course: 'Course',
  documentation: 'Documentation',
  engineering_tool: 'Engineering Tool'
};

export const DOMAIN_LABELS: Record<RoboticsDomain, string> = {
  mobile_robotics: 'Mobile Robotics',
  autonomous_ground_vehicles: 'Autonomous Ground Vehicles',
  manipulators: 'Robotic Arms & Manipulators',
  humanoids: 'Humanoid Robotics',
  aerial_robotics: 'Aerial Robotics & UAS',
  swarm_robotics: 'Swarm & Multi-Robot Systems',
  underwater_robotics: 'Underwater Robotics',
  agricultural_robotics: 'Agricultural Robotics',
  industrial_robotics: 'Industrial Robotics',
  space_robotics: 'Space Robotics',
  simulation: 'Simulation & Digital Twins',
  ai_perception: 'AI & Robotic Perception',
  hardware_sensors: 'Hardware & Sensors',
  datasets_research: 'Datasets & Research',
  learning_guides: 'Learning & Guides',
  middleware: 'Middleware & Control'
};

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
  research: 'Research'
};

export const LICENSE_STATUS_LABELS: Record<LicenseVerificationStatus, string> = {
  verified_osi: 'Runtime Prereq',
  verified_open_content: 'Reference Doc',
  verified_non_commercial_or_custom: 'Commercial SaaS',
  unverified_no_license: 'Custom Terms',
  unverified_pending: 'Pending Review'
};
