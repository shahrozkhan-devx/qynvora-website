import { useState } from 'react';
import {
  Activity,
  BarChart3,
  Bot,
  Boxes,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Cloud,
  Database,
  HeartPulse,
  LifeBuoy,
  Network,
  PackageCheck,
  Search,
  ShoppingBag,
  Sparkles,
  UsersRound,
  Workflow,
} from 'lucide-react';
import { BrandIcon } from './BrandIcon';
import './FeatureSections.css';

const PROOF_POINTS = [
  { value: '08', label: 'Salesforce solution areas' },
  { value: '04', label: 'review points in our delivery path' },
  { value: '03', label: 'system groups in the integration model' },
  { value: '01', label: 'workflow-first delivery approach' },
];

const CHALLENGES = [
  {
    label: 'ORG SPRAWL',
    title: 'No one owns the whole picture.',
    description:
      'Overlapping automations, old fields, and conflicting rules make routine changes hard to review.',
    tone: 'blue',
    icon: Boxes,
  },
  {
    label: 'LOW ADOPTION',
    title: 'Teams work around the CRM.',
    description:
      'When the system does not reflect the sales motion, people move pipeline updates back to spreadsheets.',
    tone: 'violet',
    icon: UsersRound,
  },
  {
    label: 'SILOED DATA',
    title: 'Customer context gets split.',
    description:
      'Disconnected tools and unclear record ownership make it harder to trust a complete customer view.',
    tone: 'green',
    icon: Network,
  },
  {
    label: 'UNDERUSED FEATURES',
    title: 'Useful capabilities sit idle.',
    description:
      'Teams may miss value in the features they already have when rollout, training, or process fit is unclear.',
    tone: 'amber',
    icon: Activity,
  },
];

const CAPABILITY_GROUPS = {
  core: [
    {
      icon: ChartNoAxesCombined,
      name: 'Sales Cloud',
      description: 'Lead, account, opportunity, and pipeline workflows.',
      tone: 'aqua',
    },
    {
      icon: LifeBuoy,
      name: 'Service Cloud',
      description: 'Case routing, service queues, and support knowledge.',
      tone: 'coral',
    },
    {
      icon: Search,
      name: 'Marketing Cloud',
      description: 'Campaign operations and customer journey planning.',
      tone: 'orange',
    },
    {
      icon: UsersRound,
      name: 'Experience Cloud',
      description: 'Useful portals for customers, partners, or members.',
      tone: 'blue',
    },
  ],
  platform: [
    {
      icon: Database,
      name: 'Data Cloud',
      description: 'Customer data models, matching, and activation planning.',
      tone: 'blue',
    },
    {
      icon: Bot,
      name: 'Agentforce',
      description: 'Task-focused AI assistance with review and clear ownership.',
      tone: 'violet',
    },
    {
      icon: Workflow,
      name: 'MuleSoft & integrations',
      description: 'API-led connections with explicit data boundaries.',
      tone: 'green',
    },
    {
      icon: Sparkles,
      name: 'Platform & automation',
      description: 'Maintainable custom workflows built around real team needs.',
      tone: 'orange',
    },
  ],
};

const SALESFORCE_TOOLS = [
  { label: 'Sales Cloud', icon: ChartNoAxesCombined },
  { label: 'Service Cloud', icon: HeartPulse },
  { label: 'Marketing Cloud', icon: Search },
  { label: 'Experience Cloud', icon: UsersRound },
  { label: 'Order Management', icon: PackageCheck },
  { label: 'Nonprofit Cloud', icon: BriefcaseBusiness },
  { label: 'Commerce Cloud', icon: ShoppingBag },
  { label: 'Financial Services', icon: BarChart3 },
  { label: 'Health Cloud', icon: HeartPulse },
  { label: 'Einstein', icon: Sparkles },
  { label: 'Agentforce', icon: Bot },
  { label: 'Data Cloud', icon: Database },
  { label: 'MuleSoft', icon: Workflow },
  { label: 'Slack', brand: 'slack' },
  { label: 'CPQ', icon: Cloud },
];

export const SalesforceExperienceSections = () => {
  const [activeGroup, setActiveGroup] = useState('core');

  return (
    <>
      <section className="salesforce-proof-strip" aria-label="Salesforce delivery overview">
        <div className="salesforce-feature-shell salesforce-proof-grid">
          {PROOF_POINTS.map(({ value, label }) => (
            <div className="salesforce-proof-point" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="salesforce-challenges">
        <div className="salesforce-feature-shell">
          <div className="salesforce-feature-heading">
            <p>KEY CHALLENGES</p>
            <h2>What can stop Salesforce from paying off?</h2>
          </div>
          <div className="salesforce-challenge-grid">
            {CHALLENGES.map(({ label, title, description, tone, icon: Icon }) => (
              <article className="salesforce-challenge-card" key={label}>
                <div className={`salesforce-challenge-icon salesforce-tone-${tone}`}>
                  <Icon size={18} aria-hidden="true" />
                </div>
                <span className={`salesforce-challenge-tag salesforce-tone-${tone}`}>
                  {label}
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="salesforce-capability-section" id="salesforce-capabilities">
        <div className="salesforce-feature-shell">
          <div className="salesforce-feature-heading salesforce-capability-heading">
            <p>SALESFORCE CAPABILITIES</p>
            <h2>The Salesforce capabilities we deliver.</h2>
            <span>
              Implementation, integration, and improvement shaped around your processes and team.
            </span>
          </div>
          <div className="salesforce-capability-tabs" role="tablist" aria-label="Salesforce capability groups">
            <button
              type="button"
              role="tab"
              aria-selected={activeGroup === 'core'}
              aria-controls="salesforce-capability-panel"
              onClick={() => setActiveGroup('core')}
            >
              <Cloud size={15} aria-hidden="true" />
              Core clouds
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeGroup === 'platform'}
              aria-controls="salesforce-capability-panel"
              onClick={() => setActiveGroup('platform')}
            >
              <Sparkles size={15} aria-hidden="true" />
              Platform &amp; AI
            </button>
          </div>
          <div
            className="salesforce-capability-grid"
            role="tabpanel"
            id="salesforce-capability-panel"
          >
            {CAPABILITY_GROUPS[activeGroup].map(({ icon: Icon, name, description, tone }) => (
              <article className="salesforce-capability-card" key={name}>
                <span className={`salesforce-capability-mark salesforce-tone-${tone}`}>
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3>{name}</h3>
                <p>{description}</p>
                <span className="salesforce-capability-link">Designed around your workflow</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="salesforce-tool-section">
        <div className="salesforce-feature-shell">
          <div className="salesforce-tool-heading">
            <p>TOOLS &amp; TECHNOLOGIES</p>
            <h2>Connected across the Salesforce ecosystem.</h2>
          </div>
          <div className="salesforce-tool-list">
            {SALESFORCE_TOOLS.map(({ label, brand, icon: Icon }) => (
              <span className="salesforce-tool-chip" key={label}>
                {brand
                  ? <BrandIcon brand={brand} className="salesforce-tool-brand" />
                  : <Icon size={16} aria-hidden="true" />}
                <span>{label}</span>
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
