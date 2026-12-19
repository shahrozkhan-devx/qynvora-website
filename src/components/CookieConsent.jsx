import { Cookie, Settings2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  DEFAULT_COOKIE_PREFERENCES,
  readCookieConsent,
  saveCookieConsent,
} from '../lib/cookieConsent';

const COOKIE_CATEGORIES = [
  {
    id: 'strictlyNecessary',
    title: 'Strictly Necessary',
    description:
      'Always enabled. Essential browser storage remembers this consent choice and keeps the site working.',
    required: true,
  },
  {
    id: 'analytics',
    title: 'Analytics',
    description:
      'Optional. No analytics provider or tracking script is currently connected to this website.',
  },
  {
    id: 'marketing',
    title: 'Marketing',
    description:
      'Optional. No advertising or marketing tracker is currently connected to this website.',
  },
  {
    id: 'functional',
    title: 'Functional',
    description:
      'Optional. Lets this site remember interface preferences, such as your light or dark theme.',
  },
];

export const CookieConsent = ({
  theme,
  onPreferencesChange,
  settingsOpen,
  onSettingsOpenChange,
}) => {
  const [consent, setConsent] = useState(() => readCookieConsent());
  const [draft, setDraft] = useState(
    () => readCookieConsent()?.preferences ?? { ...DEFAULT_COOKIE_PREFERENCES },
  );
  const [storageError, setStorageError] = useState('');
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!settingsOpen) return undefined;

    const previouslyFocused = document.activeElement;
    dialogRef.current?.querySelector('button')?.focus();
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onSettingsOpenChange(false);
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = [
        ...dialogRef.current.querySelectorAll(
          'button:not(:disabled), input:not(:disabled)',
        ),
      ];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [settingsOpen, onSettingsOpenChange]);

  useEffect(() => {
    if (!settingsOpen) return;
    setDraft(consent?.preferences ?? { ...DEFAULT_COOKIE_PREFERENCES });
    setStorageError('');
  }, [consent, settingsOpen]);

  const savePreferences = (preferences) => {
    const record = saveCookieConsent(preferences);
    if (!record) {
      setStorageError(
        'Your browser could not save these preferences. Check your privacy or storage settings and try again.',
      );
      return;
    }

    setConsent(record);
    setDraft(record.preferences);
    setStorageError('');
    onPreferencesChange(record.preferences);
    onSettingsOpenChange(false);
  };

  const openPreferences = () => {
    setDraft(consent?.preferences ?? { ...DEFAULT_COOKIE_PREFERENCES });
    setStorageError('');
    onSettingsOpenChange(true);
  };

  const acceptAll = () =>
    savePreferences({
      strictlyNecessary: true,
      analytics: true,
      marketing: true,
      functional: true,
    });

  const rejectOptional = () =>
    savePreferences({ ...DEFAULT_COOKIE_PREFERENCES });

  return (
    <>
      {!consent && (
        <aside
          className="qyn-cookie-banner"
          data-theme={theme}
          aria-labelledby="qyn-cookie-banner-title"
        >
          <div className="qyn-cookie-banner-copy">
            <span className="qyn-cookie-icon" aria-hidden="true">
              <Cookie size={19} />
            </span>
            <div>
              <h2 id="qyn-cookie-banner-title">Your Privacy Matters</h2>
              <p>
                This site uses essential browser storage to remember your consent
                choice. Optional analytics and marketing trackers are not
                connected; choose your preferences below.
              </p>
              {storageError && (
                <p className="qyn-cookie-storage-error" role="alert">
                  {storageError}
                </p>
              )}
            </div>
          </div>
          <div className="qyn-cookie-banner-actions">
            <button type="button" className="qyn-cookie-button qyn-cookie-primary" onClick={acceptAll}>
              Accept All
            </button>
            <button type="button" className="qyn-cookie-button" onClick={rejectOptional}>
              Reject Optional
            </button>
            <button type="button" className="qyn-cookie-button qyn-cookie-customize" onClick={openPreferences}>
              <Settings2 size={15} aria-hidden="true" />
              Customize
            </button>
          </div>
        </aside>
      )}

      {settingsOpen && (
        <div
          className="qyn-cookie-backdrop"
          data-theme={theme}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onSettingsOpenChange(false);
          }}
        >
          <section
            ref={dialogRef}
            className="qyn-cookie-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="qyn-cookie-dialog-title"
            aria-describedby="qyn-cookie-dialog-description"
          >
            <header className="qyn-cookie-dialog-header">
              <div>
                <span className="qyn-cookie-icon" aria-hidden="true">
                  <Cookie size={19} />
                </span>
                <div>
                  <p className="qyn-cookie-eyebrow">Privacy controls</p>
                  <h2 id="qyn-cookie-dialog-title">Cookie preferences</h2>
                </div>
              </div>
              <button
                type="button"
                className="qyn-cookie-close"
                aria-label="Close cookie preferences"
                onClick={() => onSettingsOpenChange(false)}
              >
                <X size={19} aria-hidden="true" />
              </button>
            </header>
            <p id="qyn-cookie-dialog-description" className="qyn-cookie-dialog-intro">
              Choose what you allow. Your choice is saved in this browser with a
              consent version and timestamp. Optional analytics and marketing
              integrations are not currently connected.
            </p>
            <div className="qyn-cookie-categories">
              {COOKIE_CATEGORIES.map((category) => (
                <label key={category.id} className="qyn-cookie-category">
                  <span className="qyn-cookie-category-copy">
                    <strong>{category.title}</strong>
                    <span>{category.description}</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={category.required ? true : draft[category.id]}
                    disabled={category.required}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        [category.id]: event.target.checked,
                      }))
                    }
                    aria-label={`${category.title}${category.required ? ', always enabled' : ''}`}
                  />
                </label>
              ))}
            </div>
            {storageError && (
              <p className="qyn-cookie-storage-error" role="alert">
                {storageError}
              </p>
            )}
            <footer className="qyn-cookie-dialog-actions">
              <button type="button" className="qyn-cookie-button" onClick={rejectOptional}>
                Reject Optional
              </button>
              <button
                type="button"
                className="qyn-cookie-button"
                onClick={() => savePreferences(draft)}
              >
                Save Preferences
              </button>
              <button
                type="button"
                className="qyn-cookie-button qyn-cookie-primary"
                onClick={acceptAll}
              >
                Accept All
              </button>
            </footer>
          </section>
        </div>
      )}
    </>
  );
};
