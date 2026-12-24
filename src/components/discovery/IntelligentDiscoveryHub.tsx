import { useEffect, useMemo, useState } from 'react';
import {
  Compass,
  Cpu,
  Layers,
  Search,
  Sparkles,
  AlertTriangle,
  ShieldCheck,
  Check,
  Copy
} from 'lucide-react';
import { runNaturalLanguageSearch, groupNlResultsByLayer } from '../../lib/nl-search';
import { buildCompatibleStack, type StackTargetInput } from '../../lib/compatibility';
import { generateLearningRoadmap, type RoadmapBuilderInput } from '../../lib/assistant';
import { REFERENCE_ARCHITECTURES } from '../../content/architectures';
import { ENGINEERING_CASE_STUDIES } from '../../content/case-studies';
import {
  DOMAIN_LABELS,
  RESOURCE_TYPE_LABELS,
  type EngineeringGuide,
  type RoboticsResource
} from '../../types/robotics';

interface IntelligentDiscoveryHubProps {
  allResources: RoboticsResource[];
  allGuides: EngineeringGuide[];
}

type DiscoveryTab = 'nl_search' | 'compatibility' | 'roadmap';

const NL_EXAMPLES = [
  'open source indoor mobile robot with ROS2 Jazzy, LiDAR and Gazebo',
  'beginner drone flight stack for PX4 simulation in Python',
  'C++ visual inertial odometry for GPS-denied UAVs',
  '6-dof robotic arm hardware with imitation learning'
];

export default function IntelligentDiscoveryHub({
  allResources,
  allGuides
}: IntelligentDiscoveryHubProps) {
  const [tab, setTab] = useState<DiscoveryTab>('nl_search');
  const [copiedBom, setCopiedBom] = useState(false);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const t = sp.get('tab');
    if (t === 'compatibility' || t === 'roadmap' || t === 'nl_search') {
      setTab(t);
    }
  }, []);

  // 1. Natural Language Search State
  const [nlQuery, setNlQuery] = useState(NL_EXAMPLES[0]);
  const nlOutcome = useMemo(
    () => runNaturalLanguageSearch(allResources, nlQuery),
    [allResources, nlQuery]
  );
  const nlLayeredGroups = useMemo(
    () => groupNlResultsByLayer(nlOutcome.results, nlOutcome.parsed),
    [nlOutcome]
  );

  // 2. Compatibility Finder State
  const [stackInput, setStackInput] = useState<StackTargetInput>({
    targetSystem: 'autonomous_uav',
    rosDistro: 'Jazzy',
    simulator: 'Gazebo',
    computeTarget: 'jetson_orin',
    requireOsiLicense: false
  });
  const stackPlan = useMemo(
    () => buildCompatibleStack(allResources, stackInput),
    [allResources, stackInput]
  );

  // 3. Roadmap Builder State
  const [roadmapInput, setRoadmapInput] = useState<RoadmapBuilderInput>({
    persona: 'software_engineer',
    goal: 'autonomous_uav',
    weeklyHours: 8
  });
  const roadmap = useMemo(
    () => generateLearningRoadmap(roadmapInput, allResources, allGuides),
    [roadmapInput, allResources, allGuides]
  );

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
        {[
          { id: 'nl_search', label: 'Natural-Language Search', icon: Search },
          { id: 'compatibility', label: 'Architecture Builder & Stack BOM', icon: Layers },
          { id: 'roadmap', label: 'Project Learning Roadmap', icon: Compass }
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as DiscoveryTab)}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
              tab === item.id
                ? 'bg-navy-900 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </button>
        ))}
      </div>

      {/* Mode 1: Natural-Language Search */}
      {tab === 'nl_search' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="nl-query-input" className="text-base font-bold text-navy-900">
                Describe what you are building in plain English
              </label>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F2FF] px-3 py-1 text-[12px] font-medium text-[#004488] dark:bg-[#0A2540] dark:text-[#7DD3FC]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Intent parser grounded in catalogue facets
              </span>
            </div>

            <input
              id="nl-query-input"
              type="search"
              value={nlQuery}
              onChange={(e) => setNlQuery(e.target.value)}
              placeholder="e.g., Find C++ SLAM implementations for GPS-denied UAVs in Gazebo..."
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
            />

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-slate-500">Examples:</span>
              {NL_EXAMPLES.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => setNlQuery(ex)}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-left text-slate-700 hover:border-blue-400 hover:bg-blue-50"
                >
                  &ldquo;{ex}&rdquo;
                </button>
              ))}
            </div>

            {/* Transparent Extracted Intent Badges */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs">
              <p className="font-semibold text-navy-900">
                Interpreted Technical Constraints ({nlOutcome.results.length} verified matches):
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {nlOutcome.parsed.inferredReasons.map((reason) => (
                  <span
                    key={reason}
                    className="rounded bg-blue-100 px-2 py-0.5 font-mono text-blue-900"
                  >
                    {reason}
                  </span>
                ))}
                {nlOutcome.parsed.residualTerms.map((term) => (
                  <span
                    key={term}
                    className="rounded bg-slate-200 px-2 py-0.5 font-mono text-slate-800"
                  >
                    keyword: {term}
                  </span>
                ))}
                {nlOutcome.relaxedFallbackUsed && (
                  <span className="rounded bg-amber-100 px-2 py-0.5 font-medium text-amber-900">
                    Broadened keywords automatically so relevant tools weren&apos;t hidden
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* 4-Layer Architecture Pick: Sensors -> Localisation -> Navigation -> Simulation */}
          <div className="grid gap-4 md:grid-cols-2">
            {nlLayeredGroups.map((grp) => (
              <section key={grp.key} className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-700">
                    {grp.label}
                  </span>
                  <span className="text-[12px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">
                    {grp.primary ? 'Recommended' : 'No direct match'}
                  </span>
                </div>

                {grp.primary ? (
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-bold text-navy-900">
                        <a href={`/resources/${grp.primary.slug}/`} className="hover:text-[#0066CC] dark:hover:text-[#2997FF]">
                          {grp.primary.title}
                        </a>
                      </h3>
                      <span className="shrink-0 font-mono text-xs text-slate-600">
                        {grp.primary.license_spdx || 'Check license'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-emerald-800">{grp.reason}</p>
                    <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">{grp.primary.short_description}</p>
                    {grp.alternatives.length > 0 && (
                      <details className="mt-3 border-t border-slate-100 pt-2 text-xs">
                        <summary className="cursor-pointer font-medium text-slate-600 hover:text-navy-950">
                          Other candidates ({grp.alternatives.length})
                        </summary>
                        <ul className="mt-1.5 space-y-1">
                          {grp.alternatives.map((alt) => (
                            <li key={alt.slug} className="flex items-center justify-between">
                              <a href={`/resources/${alt.slug}/`} className="text-[#0066CC] hover:underline dark:text-[#2997FF]">
                                {alt.title}
                              </a>
                              <span className="text-[12px] text-[#6E6E73] dark:text-[#A1A1A6]">
                                {alt.license_spdx || 'Not verified'}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">{grp.reason}</p>
                )}
              </section>
            ))}
          </div>

          {nlOutcome.results.length > 0 && (
            <details className="rounded-xl border border-slate-200 bg-white p-5">
              <summary className="cursor-pointer text-sm font-semibold text-navy-950 hover:text-blue-700">
                View all {nlOutcome.results.length} individual matches
              </summary>
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {nlOutcome.results.map((r) => (
                  <article key={r.slug} className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div>
                      <p className="font-mono text-xs text-slate-500">
                        {RESOURCE_TYPE_LABELS[r.resource_type]} · {DOMAIN_LABELS[r.primary_domain]}
                      </p>
                      <h4 className="mt-1 text-base font-bold text-navy-900">
                        <a href={`/resources/${r.slug}/`} className="hover:text-[#0066CC] dark:hover:text-[#2997FF]">{r.title}</a>
                      </h4>
                      <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">{r.short_description}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2.5 text-xs">
                      <span className="font-mono text-slate-600">{r.license_spdx || 'Not verified'}</span>
                      <a href={`/resources/${r.slug}/`} className="font-medium text-[#0066CC] hover:underline dark:text-[#2997FF]">
                        Open &rarr;
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </details>
          )}
        </div>
      )}

      {/* Mode 2: Technology Compatibility Stack Finder */}
      {tab === 'compatibility' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label htmlFor="compat-system" className="block text-xs font-semibold uppercase text-slate-600">Target Platform</label>
              <select
                id="compat-system"
                value={stackInput.targetSystem}
                onChange={(e) => setStackInput({ ...stackInput, targetSystem: e.target.value as StackTargetInput['targetSystem'] })}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="mobile_amr">Mobile Robot (AMR)</option>
                <option value="autonomous_uav">Autonomous UAV / Drone</option>
                <option value="robotic_arm">Robotic Arm / Manipulation</option>
                <option value="autonomous_vehicle">Autonomous Driving / UGV</option>
                <option value="perception_rig">3D Perception / SLAM Rig</option>
              </select>
            </div>
            <div>
              <label htmlFor="compat-ros" className="block text-xs font-semibold uppercase text-slate-600">ROS Distribution</label>
              <select
                id="compat-ros"
                value={stackInput.rosDistro}
                onChange={(e) => setStackInput({ ...stackInput, rosDistro: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="Jazzy">ROS 2 Jazzy</option>
                <option value="Humble">ROS 2 Humble</option>
                <option value="Rolling">ROS 2 Rolling</option>
                <option value="Any">ROS-agnostic / Any</option>
              </select>
            </div>
            <div>
              <label htmlFor="compat-sim" className="block text-xs font-semibold uppercase text-slate-600">Simulator</label>
              <select
                id="compat-sim"
                value={stackInput.simulator}
                onChange={(e) => setStackInput({ ...stackInput, simulator: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="Gazebo">Gazebo</option>
                <option value="MuJoCo">MuJoCo</option>
                <option value="Webots">Webots</option>
                <option value="NVIDIA Isaac Sim">NVIDIA Isaac Sim</option>
                <option value="Any">Any</option>
              </select>
            </div>
            <div>
              <label htmlFor="compat-compute" className="block text-xs font-semibold uppercase text-slate-600">Compute Target</label>
              <select
                id="compat-compute"
                value={stackInput.computeTarget}
                onChange={(e) => setStackInput({ ...stackInput, computeTarget: e.target.value as StackTargetInput['computeTarget'] })}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="ubuntu_x86">Ubuntu x86_64 Workstation</option>
                <option value="jetson_orin">NVIDIA Jetson Orin</option>
                <option value="raspberry_pi">Raspberry Pi (ARM64)</option>
                <option value="any">Any Hardware</option>
              </select>
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 w-full">
                <input
                  type="checkbox"
                  checked={stackInput.requireOsiLicense}
                  onChange={(e) => setStackInput({ ...stackInput, requireOsiLicense: e.target.checked })}
                />
                Verified OSI licenses only
              </label>
            </div>
          </div>

          {stackPlan.globalCaveats.length > 0 && (
            <div className="rounded-[6px] border border-amber-300 bg-amber-50 p-4 space-y-1.5 text-sm text-amber-950">
              {stackPlan.globalCaveats.map((c) => (
                <p key={c} className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" />
                  <span>{c}</span>
                </p>
              ))}
            </div>
          )}

          <div className="sr-card flex flex-wrap items-center justify-between gap-3 bg-[#1D1D1F] px-6 py-5 text-[#F5F5F7] border-transparent">
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-wider text-[#2997FF]">
                Exportable Stack &amp; Compare
              </span>
              <p className="text-xs text-slate-300">
                Export your synthesized stack to a reproducible VCS manifest or inspect side-by-side tradeoffs.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const topItems = stackPlan.layers
                    .flatMap((l) => l.recommendations.slice(0, 1))
                    .map((rec) => rec.resource)
                    .filter((r) => r.github_url);
                  const yaml = [
                    `# SARISA Stack Builder BOM (${stackInput.targetSystem} | ${stackInput.rosDistro} | ${stackInput.simulator})`,
                    'repositories:',
                    ...topItems.map(
                      (r) =>
                        `  ${r.slug}:\n    type: git\n    url: ${r.github_url}.git\n    version: HEAD # Verified ${r.license_spdx || 'Check license'}`
                    )
                  ].join('\n');
                  navigator.clipboard.writeText(yaml);
                  setCopiedBom(true);
                  setTimeout(() => setCopiedBom(false), 1800);
                }}
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-slate-700 bg-[#111827] px-3 py-2 font-mono text-xs font-semibold text-teal-300 hover:border-orange-500"
              >
                {copiedBom ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedBom ? 'Copied VCS BOM' : 'Copy ros2.repos BOM'}
              </button>
              <a
                href={`/compare/?items=${encodeURIComponent(
                  stackPlan.layers
                    .flatMap((l) => l.recommendations.slice(0, 1))
                    .map((rec) => rec.resource.slug)
                    .slice(0, 4)
                    .join(',')
                )}`}
                className="rounded-[4px] bg-[#c2410c] px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-[#ea580c]"
              >
                Compare Layer Stacks &rarr;
              </a>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="sr-card p-5 space-y-2.5">
              <div className="text-[13px] font-semibold text-[#0066CC] dark:text-[#2997FF]">Matching Reference Architectures</div>
              <div className="space-y-2">
                {REFERENCE_ARCHITECTURES.slice(0, 3).map((a) => (
                  <a key={a.slug} href={`/architectures/${a.slug}/`} className="block rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-[13px] font-medium text-[#1D1D1F] hover:text-[#0066CC] dark:bg-black dark:text-[#F5F5F7] dark:hover:text-[#2997FF]">
                    {a.title} &rarr;
                  </a>
                ))}
              </div>
            </div>
            <div className="sr-card p-5 space-y-2.5">
              <div className="text-[13px] font-semibold text-[#B45309] dark:text-[#FCD34D]">Related Case Studies</div>
              <div className="space-y-2">
                {ENGINEERING_CASE_STUDIES.slice(0, 3).map((cs) => (
                  <a key={cs.slug} href={`/case-studies/${cs.slug}/`} className="block rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-[13px] font-medium text-[#1D1D1F] hover:text-[#0066CC] dark:bg-black dark:text-[#F5F5F7] dark:hover:text-[#2997FF]">
                    {cs.title} &rarr;
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {stackPlan.layers
              .filter((l) => l.recommendations.length > 0)
              .map((layer) => (
                <section key={layer.layer} className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                  <h3 className="flex items-center gap-2 text-base font-bold text-navy-900">
                    <Cpu className="h-4 w-4 text-blue-700" />
                    {layer.label}
                  </h3>
                  <div className="space-y-2.5">
                    {layer.recommendations.map(({ resource, fitReasons, caveats }) => (
                      <div key={resource.slug} className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <a
                            href={`/resources/${resource.slug}/`}
                            className="font-semibold text-sm text-navy-900 hover:text-blue-700"
                          >
                            {resource.title}
                          </a>
                          {resource.license_verification_status === 'verified_osi' && (
                            <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#14532D] dark:text-[#6EE7B7]">
                              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> {resource.license_spdx}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[12px] text-[#6E6E73] dark:text-[#A1A1A6]">
                          {fitReasons.join(' · ')}
                        </p>
                        {caveats.length > 0 && (
                          <p className="mt-1 text-[12px] text-[#78350F] dark:text-[#FCD34D]">
                            Caveat: {caveats.join(' · ')}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              ))}
          </div>
        </div>
      )}

      {/* Mode 3: AI-Assisted Learning Roadmap Builder */}
      {tab === 'roadmap' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="rm-persona" className="block text-xs font-semibold uppercase text-slate-600">Your Background</label>
              <select
                id="rm-persona"
                value={roadmapInput.persona}
                onChange={(e) => setRoadmapInput({ ...roadmapInput, persona: e.target.value as RoadmapBuilderInput['persona'] })}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="student_beginner">Student / Beginner</option>
                <option value="software_engineer">Software Engineer (C++/Python)</option>
                <option value="researcher">Robotics Researcher</option>
                <option value="hardware_maker">Hardware Developer / Maker</option>
              </select>
            </div>
            <div>
              <label htmlFor="rm-goal" className="block text-xs font-semibold uppercase text-slate-600">Target Robotics Goal</label>
              <select
                id="rm-goal"
                value={roadmapInput.goal}
                onChange={(e) => setRoadmapInput({ ...roadmapInput, goal: e.target.value as RoadmapBuilderInput['goal'] })}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="mobile_amr">Autonomous Mobile Robot (ROS 2 + Nav2)</option>
                <option value="autonomous_uav">Autonomous Drone (PX4 + ROS 2 + VIO)</option>
                <option value="manipulation_ai">Robotic Arms &amp; Imitation Learning</option>
                <option value="slam_perception">SLAM, VIO &amp; 3D Perception</option>
                <option value="simulation">Simulation &amp; Digital Twins</option>
              </select>
            </div>
            <div>
              <label htmlFor="rm-hours" className="block text-xs font-semibold uppercase text-slate-600">
                Weekly Study Hours: {roadmapInput.weeklyHours} hrs/wk
              </label>
              <input
                id="rm-hours"
                type="range"
                min={3}
                max={25}
                value={roadmapInput.weeklyHours}
                onChange={(e) => setRoadmapInput({ ...roadmapInput, weeklyHours: Number(e.target.value) })}
                className="mt-3 w-full"
              />
            </div>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-block rounded-full bg-white px-3 py-1 text-[12px] font-medium text-[#004488] dark:bg-black dark:text-[#7DD3FC]">
                {roadmap.sourceLabel}
              </span>
              <h3 className="mt-2 text-lg font-bold text-navy-900">
                {roadmap.totalEstimatedWeeks}-Week Study &amp; Build Plan for {roadmap.persona}
              </h3>
            </div>
            <span className="font-mono text-xs text-slate-600">
              Pace: {roadmap.weeklyHours} hrs / week
            </span>
          </div>

          <div className="space-y-4">
            {roadmap.phases.map((phase) => (
              <article key={phase.phaseNumber} className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-lg font-bold text-navy-900">
                    Phase {phase.phaseNumber}: {phase.title}
                  </h4>
                  <span className="rounded bg-navy-900 px-2.5 py-1 font-mono text-xs font-semibold text-white">
                    {phase.weeksLabel}
                  </span>
                </div>
                <p className="text-sm text-slate-700">
                  <strong>Verification Milestone:</strong> {phase.milestone}
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500 mb-2">Engineering Guides</p>
                    {phase.guides.length === 0 ? (
                      <p className="text-xs text-slate-500">Follow upstream documentation in the linked resources.</p>
                    ) : (
                      <ul className="space-y-1.5">
                        {phase.guides.map((g) => (
                          <li key={g.slug}>
                            <a href={`/guides/${g.slug}/`} className="text-[14px] font-medium text-[#0066CC] hover:underline dark:text-[#2997FF]">
                              {g.title} ({g.estimated_minutes} min)
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500 mb-2">Verified Open-Source Resources</p>
                    <div className="flex flex-wrap gap-2">
                      {phase.resources.map((r) => (
                        <a
                          key={r.slug}
                          href={`/resources/${r.slug}/`}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:border-blue-400"
                        >
                          {r.title} &rarr;
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
