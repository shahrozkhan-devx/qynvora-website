import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CircleHelp } from 'lucide-react';
import { BrandIcon } from '../BrandIcon';
import {
  SOLUTION_DETAILS,
  getSolutionDetail,
  getSolutionPlatform,
} from '../../data/solutionsContent';

export const SolutionDetailPage = ({
  solutionId,
  onNavigateSolution,
  onStartConsultation,
}) => {
  const solution = getSolutionDetail(solutionId);
  if (!solution) return null;

  const platform = getSolutionPlatform(solution.platformId);
  if (!platform) return null;

  const relatedSolutions = SOLUTION_DETAILS.filter(
    (item) => item.platformId === solution.platformId && item.id !== solution.id
  ).slice(0, 3);

  return (
    <div className={`solution-detail solution-detail-${platform.id}`}>
      <section className="solution-detail-hero">
        <div className="solution-detail-shell">
          <button
            type="button"
            className="solution-detail-back"
            onClick={() => onNavigateSolution(platform.id)}
          >
            <ArrowLeft size={14} /> {platform.title}
          </button>
          <div className="solution-detail-hero-grid">
            <div className="solution-detail-copy">
              <p className="solution-detail-eyebrow">{solution.eyebrow}</p>
              <h1>{solution.title}</h1>
              <p className="solution-detail-lede">{solution.description}</p>
              <div className="solution-detail-actions">
                <button type="button" onClick={onStartConsultation}>
                  Discuss this workflow <ArrowUpRight size={15} />
                </button>
                <span><BrandIcon brand={platform.brand} /> {platform.title}</span>
              </div>
            </div>
            <div className="solution-detail-blueprint">
              <div className="solution-blueprint-head">
                <span>WORKFLOW MAP / 01</span>
                <span>SCOPED TO YOUR TEAM</span>
              </div>
              <div className="solution-blueprint-flow">
                <div><i>01</i><strong>Current state</strong><small>People · tools · handoffs</small></div>
                <span className="solution-blueprint-connector"><b /><b /><b /></span>
                <div className="solution-blueprint-focus"><i>02</i><strong>Agreed workflow</strong><small>Rules · access · data</small></div>
                <span className="solution-blueprint-connector"><b /><b /><b /></span>
                <div><i>03</i><strong>Review &amp; improve</strong><small>Test · learn · adjust</small></div>
              </div>
              <div className="solution-blueprint-foot">
                <CircleHelp size={14} />
                <span>Example delivery sequence; the project plan is defined with you.</span>
              </div>
            </div>
          </div>
          <div className="solution-detail-overview">
            <span>THE OPPORTUNITY</span>
            <p>{solution.overview}</p>
          </div>
        </div>
      </section>

      <section className="solution-detail-capabilities">
        <div className="solution-detail-shell">
          <div className="solution-detail-heading">
            <p className="solutions-section-kicker">POSSIBLE SCOPE AREAS</p>
            <h2>Make the important decisions visible early.</h2>
          </div>
          <div className="solution-detail-capability-grid">
            {solution.capabilities.map(([title, description], index) => (
              <article className="solution-detail-capability" key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="solution-detail-delivery">
        <div className="solution-detail-shell solution-detail-delivery-grid">
          <div className="solution-detail-delivery-heading">
            <p className="solutions-section-kicker">A CLEAR DELIVERY PATH</p>
            <h2>From the current setup to a reviewed next step.</h2>
            <p>
              Each phase is adjusted to your platform access, data quality,
              stakeholders, and release requirements.
            </p>
          </div>
          <ol>
            {solution.delivery.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{step}</strong>
                <Check size={14} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="solution-detail-faq">
        <div className="solution-detail-shell solution-detail-faq-grid">
          <div>
            <p className="solutions-section-kicker">QUESTIONS TO START WITH</p>
            <h2>Good implementation starts with context.</h2>
            <p>We will clarify your current tools, requirements, and constraints before recommending scope.</p>
          </div>
          <div className="solution-detail-faq-list">
            {solution.faq.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<ArrowRight size={14} /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="solution-detail-related">
        <div className="solution-detail-shell">
          <div className="solution-detail-related-head">
            <div>
              <p className="solutions-section-kicker">RELATED AREAS</p>
              <h2>Explore more {platform.title} work.</h2>
            </div>
            <button type="button" onClick={() => onNavigateSolution(platform.id)}>
              Platform overview <ArrowRight size={14} />
            </button>
          </div>
          <div className="solution-detail-related-grid">
            {relatedSolutions.map((item) => (
              <button type="button" key={item.id} onClick={() => onNavigateSolution(item.id)}>
                <span>{item.eyebrow.split('/')[1]?.trim()}</span>
                <strong>{item.title}</strong>
                <ArrowUpRight size={15} />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="solution-detail-cta">
        <div className="solution-detail-shell">
          <div>
            <span>LET’S MAP YOUR NEXT STEP</span>
            <h2>Bring the workflow, questions, and constraints you already know.</h2>
          </div>
          <button type="button" onClick={onStartConsultation}>
            Start a conversation <ArrowUpRight size={15} />
          </button>
        </div>
      </section>
    </div>
  );
};
