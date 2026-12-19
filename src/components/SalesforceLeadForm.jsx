import { useRef, useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Loader2 } from 'lucide-react';
import { FIELD_LIMITS } from '../data/formLimits';
import './FeatureSections.css';

const INITIAL_VALUES = {
  name: '',
  email: '',
  company: '',
  market: 'Pakistan',
  topic: 'New Salesforce implementation',
  message: '',
  consent: false,
};

export const SalesforceLeadForm = () => {
  const submissionInProgress = useRef(false);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedId, setSubmittedId] = useState('');
  const [confirmationEmailSent, setConfirmationEmailSent] = useState(false);

  const updateValue = (event) => {
    const { name, value, checked, type } = event.target;
    setValues((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (submissionInProgress.current) return;

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.querySelector(':invalid')?.focus();
      return;
    }

    const cleanName = values.name.trim().slice(0, FIELD_LIMITS.inquiryNameMax);
    const cleanEmail = values.email.trim().slice(0, FIELD_LIMITS.emailMax);
    const cleanCompany = values.company.trim().slice(0, FIELD_LIMITS.inquiryCompanyMax);
    const cleanMessage = values.message.trim();

    if (cleanName.length < FIELD_LIMITS.inquiryNameMin) {
      setError('Please complete all required fields correctly.');
      return;
    }
    if (cleanMessage.length < FIELD_LIMITS.inquiryMessageMin) {
      setError('Please complete all required fields correctly.');
      return;
    }

    submissionInProgress.current = true;
    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          company: cleanCompany || undefined,
          market: values.market,
          serviceArea: 'Integration & Customization',
          budgetRange: 'To be discussed',
          message: `Salesforce request: ${values.topic}\n\n${cleanMessage}`,
          website: String(new FormData(form).get('website') || ''),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          response.status === 400
            ? 'validation'
            : typeof result.error === 'string'
              ? result.error
              : 'request',
        );
      }
      if (typeof result.id !== 'string' || result.id.length === 0) {
        throw new Error('request');
      }

      setSubmittedId(result.id);
      setConfirmationEmailSent(result.confirmationEmailSent === true);
      setValues(INITIAL_VALUES);
    } catch (submitError) {
      if (submitError instanceof Error && submitError.message === 'validation') {
        setError('Please complete all required fields correctly.');
      } else {
        const feedback =
          submitError instanceof TypeError
            ? 'Network connection issue. Please check your internet connection and try again.'
            : submitError instanceof Error && submitError.message !== 'request'
              ? submitError.message
              : 'Unable to submit your inquiry. Please try again.';
        setError(feedback);
      }
    } finally {
      submissionInProgress.current = false;
      setSubmitting(false);
    }
  };

  if (submittedId) {
    return (
      <section className="salesforce-lead-section" aria-labelledby="salesforce-lead-heading">
        <div className="salesforce-feature-shell salesforce-lead-layout">
          <SalesforceLeadIntroduction />
          <div className="salesforce-lead-success" role="status" aria-live="polite">
            <CheckCircle2 size={30} aria-hidden="true" />
            <h3>Request received</h3>
            <p>
              Your reference is <strong>{submittedId}</strong>. The Qynvora team will
              follow up about your Salesforce goals.
            </p>
            <p>
              {confirmationEmailSent
                ? 'A confirmation email has been sent. Please check your inbox and spam folder.'
                : 'Your request reached our team, but we could not send a confirmation email. Please check the email address or contact us directly.'}
            </p>
            <button type="button" onClick={() => setSubmittedId('')}>
              Send another request
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="salesforce-lead-section" aria-labelledby="salesforce-lead-heading">
      <div className="salesforce-feature-shell salesforce-lead-layout">
        <SalesforceLeadIntroduction />
        <form className="salesforce-lead-form" onSubmit={handleSubmit}>
          <input
            aria-hidden="true"
            autoComplete="off"
            className="salesforce-lead-honeypot"
            name="website"
            tabIndex={-1}
            type="text"
          />
          <div className="salesforce-lead-fields">
            <label>
              <span>Full name <b>*</b></span>
              <input
                autoComplete="name"
                maxLength={FIELD_LIMITS.inquiryNameMax}
                name="name"
                onChange={updateValue}
                placeholder="Your name"
                required
                value={values.name}
              />
            </label>
            <label>
              <span>Work email <b>*</b></span>
              <input
                autoComplete="email"
                maxLength={FIELD_LIMITS.emailMax}
                name="email"
                onChange={updateValue}
                placeholder="you@company.com"
                required
                type="email"
                value={values.email}
              />
            </label>
            <label>
              <span>Company <small>Optional</small></span>
              <input
                autoComplete="organization"
                maxLength={FIELD_LIMITS.inquiryCompanyMax}
                name="company"
                onChange={updateValue}
                placeholder="Company or organization"
                value={values.company}
              />
            </label>
            <label>
              <span>What brings you here? <b>*</b></span>
              <select name="topic" onChange={updateValue} required value={values.topic}>
                <option>New Salesforce implementation</option>
                <option>Improve an existing Salesforce org</option>
                <option>Connect systems or migrate data</option>
                <option>Explore Salesforce platform and AI</option>
              </select>
            </label>
            <label>
              <span>Preferred region <b>*</b></span>
              <select name="market" onChange={updateValue} required value={values.market}>
                <option value="Pakistan">Pakistan</option>
                <option value="International">International</option>
              </select>
            </label>
            <label className="salesforce-lead-message">
              <span>What would you like to improve? <b>*</b></span>
              <textarea
                maxLength={FIELD_LIMITS.inquiryMessageMax - 80}
                minLength={FIELD_LIMITS.inquiryMessageMin}
                name="message"
                onChange={updateValue}
                placeholder="A few sentences about your current setup and goals is enough to get started."
                required
                rows={4}
                value={values.message}
              />
            </label>
          </div>

          <label className="salesforce-lead-consent">
            <input
              checked={values.consent}
              name="consent"
              onChange={updateValue}
              required
              type="checkbox"
            />
            <span>
              I agree that Qynvora Solutions may use these details to respond to my request.
            </span>
          </label>

          {error && <p className="salesforce-lead-error" role="alert">{error}</p>}

          <div className="salesforce-lead-submit-row">
            <p>We’ll use your information only to follow up about this inquiry.</p>
            <button disabled={submitting} type="submit">
              {submitting ? 'Sending request…' : 'Send my request'}
              {submitting ? (
                <Loader2 className="qyn-toast-spinner" size={16} aria-hidden="true" />
              ) : (
                <ArrowRight size={16} aria-hidden="true" />
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

const SalesforceLeadIntroduction = () => (
  <div className="salesforce-lead-copy">
    <p>GET STARTED</p>
    <h2 id="salesforce-lead-heading">Tell us what Salesforce needs to do for you.</h2>
    <p>
      Share your current setup and the outcome you want. A short outline is enough to start a
      useful conversation.
    </p>
    <ul className="salesforce-lead-points">
      <li><Check size={15} aria-hidden="true" />Start with the workflow that matters most.</li>
      <li><Check size={15} aria-hidden="true" />Choose the Salesforce topic that fits your request.</li>
      <li><Check size={15} aria-hidden="true" />Company details are optional.</li>
      <li><Check size={15} aria-hidden="true" />We’ll follow up with a practical next step.</li>
    </ul>
  </div>
);
