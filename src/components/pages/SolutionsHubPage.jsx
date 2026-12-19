import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Cloud,
  Database,
  GitBranch,
  Layers3,
} from 'lucide-react';
import { BrandIcon } from '../BrandIcon';
import { SOLUTION_PLATFORMS } from '../../data/solutionsContent';

export const SolutionsHubPage = ({
  onNavigateSolution,
  onStartConsultation,
}) => (
  <div className="solutions-catalog">
    <section className="solutions-catalog-hero">
      <div className="solutions-catalog-shell solutions-catalog-hero-grid">
        <div className="solutions-catalog-copy">
          <p className="solutions-catalog-eyebrow">
            <span /> PLATFORM &amp; PRODUCT SOLUTIONS
          </p>
          <h1>Better systems begin with the work people need to do.</h1>
          <p>
            Choose the platform that fits your operation. We help shape the
            workflows, connections, and product details around your team.
          </p>
          <div className="solutions-catalog-actions">
            <a href="#solution-platforms">
              Explore platform paths <ArrowDownRight size={15} />
            </a>
            <button type="button" onClick={onStartConsultation}>
              Discuss your requirements <ArrowUpRight size={15} />
            </button>
          </div>
          <div className="solutions-catalog-note">
            <span><GitBranch size={15} /></span>
            <p>Platform choices are recommendations to evaluate—not a one-size-fits-all promise.</p>
          </div>
        </div>

        <div className="solutions-catalog-visual" aria-label="Illustration of connected business platforms">
          <div className="solutions-catalog-visual-head">
            <span>QYNVORA / SYSTEMS MAP</span>
            <span><i /> READY TO EXPLORE</span>
          </div>
          <div className="solutions-catalog-map">
            <div className="solutions-catalog-orbit solutions-catalog-orbit-a" />
            <div className="solutions-catalog-orbit solutions-catalog-orbit-b" />
            <div className="solutions-catalog-map-node solutions-catalog-map-customer">
              <span><Braces size={16} /></span>
              <strong>Customer journeys</strong>
              <small>People &amp; interactions</small>
            </div>
            <div className="solutions-catalog-map-node solutions-catalog-map-data">
              <span><Database size={16} /></span>
              <strong>Business data</strong>
              <small>Records &amp; ownership</small>
            </div>
            <div className="solutions-catalog-map-core">
              <span><Layers3 size={22} /></span>
              <strong>Connected work</strong>
              <small>Systems fit the process</small>
            </div>
            <div className="solutions-catalog-map-node solutions-catalog-map-cloud">
              <span><Cloud size={16} /></span>
              <strong>Platform tools</strong>
              <small>Products &amp; services</small>
            </div>
            <span className="solutions-catalog-map-line solutions-catalog-line-a" />
            <span className="solutions-catalog-map-line solutions-catalog-line-b" />
            <span className="solutions-catalog-map-line solutions-catalog-line-c" />
          </div>
          <div className="solutions-catalog-visual-foot">
            <span>01 / DISCOVER</span>
            <span>02 / CONNECT</span>
            <span>03 / IMPROVE</span>
          </div>
        </div>
      </div>
      <div className="solutions-catalog-hero-foot solutions-catalog-shell">
        <span>QYNVORA SOLUTIONS</span>
        <span>Systems shaped around real operations</span>
      </div>
    </section>

    <section className="solutions-platforms" id="solution-platforms">
      <div className="solutions-catalog-shell">
        <div className="solutions-platforms-intro">
          <div>
            <p className="solutions-section-kicker">PLATFORM PATHS</p>
            <h2>Start with the systems your team already knows.</h2>
          </div>
          <p>
            Browse a platform overview, then explore focused solution areas.
            Each page explains the kind of work that can be scoped for your
            specific setup.
          </p>
        </div>
        <div className="solutions-platform-list">
          {SOLUTION_PLATFORMS.map((platform, index) => (
            <article className={`solutions-platform-card solutions-platform-${platform.id}`} key={platform.id}>
              <div className="solutions-platform-top">
                <span className="solutions-platform-logo">
                  <BrandIcon brand={platform.brand} />
                </span>
                <span className="solutions-platform-index">0{index + 1} / PLATFORM</span>
              </div>
              <div className="solutions-platform-body">
                <div className="solutions-platform-copy">
                  <p>{platform.label}</p>
                  <h3>{platform.title}</h3>
                  <span>{platform.description}</span>
                  <button type="button" onClick={() => onNavigateSolution(platform.id)}>
                    View platform overview <ArrowUpRight size={15} />
                  </button>
                </div>
                <div className="solutions-platform-links">
                  {platform.solutions.map((solution) => (
                    <button
                      type="button"
                      key={solution.id}
                      onClick={() => onNavigateSolution(solution.id)}
                    >
                      <span>
                        <strong>{solution.title}</strong>
                        <small>{solution.description}</small>
                      </span>
                      <ArrowRight size={15} />
                    </button>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="solutions-catalog-cta">
      <div className="solutions-catalog-shell solutions-catalog-cta-card">
        <div>
          <p className="solutions-section-kicker">NEED HELP CHOOSING?</p>
          <h2>Start with your workflow. We’ll help map the platform options.</h2>
        </div>
        <button type="button" onClick={onStartConsultation}>
          Talk to Qynvora <ArrowUpRight size={16} />
        </button>
      </div>
    </section>
  </div>
);
