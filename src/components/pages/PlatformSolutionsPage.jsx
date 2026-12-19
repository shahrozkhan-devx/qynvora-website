import { ArrowRight, ArrowUpRight, Check, ChevronRight, CircleHelp } from 'lucide-react';
import { BrandIcon } from '../BrandIcon';
import { SOLUTION_PLATFORMS, getSolutionPlatform } from '../../data/solutionsContent';

export const PlatformSolutionsPage = ({
  platformId,
  onNavigateSolution,
  onStartConsultation,
}) => {
  const platform = getSolutionPlatform(platformId);
  if (!platform || platform.id === 'salesforce') return null;

  const platformIndex = SOLUTION_PLATFORMS.findIndex((item) => item.id === platform.id) + 1;

  return (
    <div className={`platform-solutions platform-solutions-${platform.id}`}>
      <section className="platform-solutions-hero">
        <div className="platform-solutions-shell">
          <button
            type="button"
            className="platform-solutions-back"
            onClick={() => onNavigateSolution('')}
          >
            <ArrowRight size={14} /> All solutions
          </button>
          <div className="platform-solutions-hero-grid">
            <div className="platform-solutions-copy">
              <p className="platform-solutions-eyebrow">
                PLATFORM {String(platformIndex).padStart(2, '0')} / {platform.label}
              </p>
              <div className="platform-solutions-brand">
                <BrandIcon brand={platform.brand} />
                <span>{platform.title}</span>
              </div>
              <h1>{platform.pageDescription}</h1>
              <p>{platform.description}</p>
              <button type="button" onClick={onStartConsultation}>
                Plan a platform review <ArrowUpRight size={16} />
              </button>
            </div>
            <div className="platform-solutions-side">
              <span className="platform-solutions-side-label">A PRACTICAL STARTING POINT</span>
              <h2>Connect platform decisions to the everyday work.</h2>
              <div className="platform-solutions-side-row">
                <span>01</span><strong>Understand the current setup</strong><Check size={14} />
              </div>
              <div className="platform-solutions-side-row">
                <span>02</span><strong>Define the desired workflow</strong><Check size={14} />
              </div>
              <div className="platform-solutions-side-row">
                <span>03</span><strong>Agree boundaries and ownership</strong><ChevronRight size={14} />
              </div>
              <p><CircleHelp size={14} /> Every recommendation depends on your platform, data, and team needs.</p>
            </div>
          </div>
        </div>
        <div className="platform-solutions-hero-rule" />
      </section>

      <section className="platform-solutions-areas">
        <div className="platform-solutions-shell">
          <div className="platform-solutions-heading">
            <p className="solutions-section-kicker">SOLUTION AREAS</p>
            <h2>Explore the work that fits your platform.</h2>
            <span>
              Choose a focused area to see practical scope considerations,
              delivery steps, and the questions we would clarify together.
            </span>
          </div>
          <div className="platform-solutions-grid">
            {platform.solutions.map((solution, index) => (
              <button
                type="button"
                className="platform-solution-card"
                key={solution.id}
                onClick={() => onNavigateSolution(solution.id)}
              >
                <span className="platform-solution-card-top">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <ArrowUpRight size={16} />
                </span>
                <strong>{solution.title}</strong>
                <small>{solution.description}</small>
                <span className="platform-solution-card-more">Explore scope <ArrowRight size={13} /></span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="platform-solutions-cta">
        <div className="platform-solutions-shell">
          <div>
            <span>HAVE AN EXISTING SETUP?</span>
            <h2>Bring your current platform questions into the first conversation.</h2>
          </div>
          <button type="button" onClick={onStartConsultation}>
            Discuss your setup <ArrowUpRight size={15} />
          </button>
        </div>
      </section>
    </div>
  );
};
