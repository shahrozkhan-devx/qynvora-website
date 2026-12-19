export const COOKIE_CONSENT_KEY = 'qynvora-cookie-consent';
export const COOKIE_CONSENT_VERSION = 1;
export const THEME_PREFERENCE_KEY = 'qynvora-theme';

export const DEFAULT_COOKIE_PREFERENCES = Object.freeze({
  strictlyNecessary: true,
  analytics: false,
  marketing: false,
  functional: false,
});

export function readCookieConsent() {
  if (typeof window === 'undefined') return null;

  try {
    const stored = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!stored) return null;

    const record = JSON.parse(stored);
    const preferences = record?.preferences;
    if (
      record?.version !== COOKIE_CONSENT_VERSION ||
      typeof record.updatedAt !== 'string' ||
      Number.isNaN(Date.parse(record.updatedAt)) ||
      preferences?.strictlyNecessary !== true ||
      typeof preferences.analytics !== 'boolean' ||
      typeof preferences.marketing !== 'boolean' ||
      typeof preferences.functional !== 'boolean'
    ) {
      return null;
    }

    return {
      version: COOKIE_CONSENT_VERSION,
      updatedAt: record.updatedAt,
      preferences: {
        strictlyNecessary: true,
        analytics: preferences.analytics,
        marketing: preferences.marketing,
        functional: preferences.functional,
      },
    };
  } catch {
    return null;
  }
}

export function saveCookieConsent(preferences) {
  if (typeof window === 'undefined') return null;

  const record = {
    version: COOKIE_CONSENT_VERSION,
    updatedAt: new Date().toISOString(),
    preferences: {
      strictlyNecessary: true,
      analytics: preferences.analytics === true,
      marketing: preferences.marketing === true,
      functional: preferences.functional === true,
    },
  };

  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(record));
    return record;
  } catch {
    return null;
  }
}

export function readThemePreference(functionalConsent) {
  if (!functionalConsent || typeof window === 'undefined') return 'light';

  try {
    return window.localStorage.getItem(THEME_PREFERENCE_KEY) === 'dark'
      ? 'dark'
      : 'light';
  } catch {
    return 'light';
  }
}
