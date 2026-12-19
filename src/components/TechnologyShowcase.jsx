import { BrandIcon } from './BrandIcon';
import './FeatureSections.css';

const HOME_TOOLS = [
  { brand: 'react', label: 'React' },
  { brand: 'javascript', label: 'JavaScript' },
  { brand: 'nodejs', label: 'Node.js' },
  { brand: 'express', label: 'Express' },
  { brand: 'postgresql', label: 'PostgreSQL' },
  { brand: 'github', label: 'GitHub' },
  { brand: 'playwright', label: 'Playwright' },
  { brand: 'astro', label: 'Astro' },
  { brand: 'shopify', label: 'Shopify' },
  { brand: 'salesforce', label: 'Salesforce' },
  { brand: 'microsoft', label: 'Microsoft' },
  { brand: 'slack', label: 'Slack' },
];

const RESOURCE_TOOLS = [
  { brand: 'react', label: 'React' },
  { brand: 'javascript', label: 'JavaScript' },
  { brand: 'nodejs', label: 'Node.js' },
  { brand: 'postgresql', label: 'PostgreSQL' },
  { brand: 'github', label: 'GitHub' },
  { brand: 'playwright', label: 'Playwright' },
  { brand: 'googleanalytics', label: 'Google Analytics' },
  { brand: 'slack', label: 'Slack' },
];

export const TechnologyShowcase = ({
  variant = 'home',
}) => {
  const isResources = variant === 'resources';
  const tools = isResources ? RESOURCE_TOOLS : HOME_TOOLS;

  return (
    <section
      className={`technology-showcase technology-showcase-${variant}`}
      aria-labelledby={`technology-showcase-${variant}-title`}
    >
      <div className="technology-showcase-shell">
        <p className="technology-showcase-eyebrow">
          {isResources ? 'TOOLS USED IN OUR GUIDES' : 'TOOLS & TECHNOLOGIES'}
        </p>
        <h2 id={`technology-showcase-${variant}-title`}>
          {isResources
            ? 'A practical stack for ideas that reach production.'
            : 'Equipped with the tools to build and improve.'}
        </h2>
        <div className="technology-showcase-list">
          {tools.map(({ brand, label }) => (
            <span className="technology-showcase-chip" key={brand}>
              <BrandIcon brand={brand} className="technology-showcase-logo" />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
