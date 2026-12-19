import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { AgencyFooter } from "./components/AgencyFooter";
import { AgencyHeader } from "./components/AgencyHeader";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { CookieConsent } from "./components/CookieConsent";
import {
  NotificationProvider,
  ToastViewport,
  useNotifications,
} from "./components/NotificationProvider";
import { AboutPage } from "./components/pages/AboutPage";
import { ContactPage } from "./components/pages/ContactPage";
import { HomePage } from "./components/pages/HomePage";
import { IndustriesPage } from "./components/pages/IndustriesPage";
import { InsightsPage } from "./components/pages/InsightsPage";
import { ServicesPage } from "./components/pages/ServicesPage";
import { SalesforcePage } from "./components/pages/SalesforcePage";
import { SolutionsHubPage } from "./components/pages/SolutionsHubPage";
import { PlatformSolutionsPage } from "./components/pages/PlatformSolutionsPage";
import { SolutionDetailPage } from "./components/pages/SolutionDetailPage";
import { WorkPage } from "./components/pages/WorkPage";
import {
  DEFAULT_COOKIE_PREFERENCES,
  readCookieConsent,
  readThemePreference,
  THEME_PREFERENCE_KEY,
} from "./lib/cookieConsent";
import {
  getSolutionDetail,
  getSolutionPlatform,
} from "./data/solutionsContent";
function parseHashRoute() {
  const raw = window.location.hash.replace(/^#\/?/, "").trim();
  if (!raw) return { route: "home" };
  const [segment, param] = raw.split("/");
  const valid = [
    "home",
    "services",
    "solutions",
    "work",
    "industries",
    "insights",
    "about",
    "contact"
  ];
  if (valid.includes(segment)) {
    return { route: segment, param };
  }
  return { route: "home" };
}
function App() {
  return /* @__PURE__ */ jsx(NotificationProvider, { children: /* @__PURE__ */ jsx(AppContent, {}) });
}
function AppContent() {
  const { notify } = useNotifications();
  const storageWarningShown = useRef(false);
  const initial = parseHashRoute();
  const [cookiePreferences, setCookiePreferences] = useState(
    () => readCookieConsent()?.preferences ?? { ...DEFAULT_COOKIE_PREFERENCES }
  );
  const [theme, setTheme] = useState(
    () => readThemePreference(readCookieConsent()?.preferences.functional === true)
  );
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);
  const [route, setRoute] = useState(initial.route);
  const [routeParam, setRouteParam] = useState(initial.param);
  const [contactService, setContactService] = useState(void 0);
  const [contactMarket, setContactMarket] = useState(void 0);
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setRoute(parsed.route);
      setRouteParam(parsed.param);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  useEffect(() => {
    document.documentElement.style.colorScheme = theme;
    try {
      if (cookiePreferences.functional) {
        window.localStorage.setItem(THEME_PREFERENCE_KEY, theme);
      } else {
        window.localStorage.removeItem(THEME_PREFERENCE_KEY);
      }
    } catch {
      if (!storageWarningShown.current) {
        storageWarningShown.current = true;
        notify({
          type: "warning",
          message: "Your browser blocked preference storage. Theme changes will reset after refresh."
        });
      }
    }
  }, [theme, cookiePreferences.functional, notify]);
  const navigateTo = (page, param) => {
    const targetHash = page === "home" ? "#/" : param ? `#/${page}/${param}` : `#/${page}`;
    window.location.hash = targetHash;
    setRoute(page);
    setRouteParam(param);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const startConsultation = (options) => {
    if (options?.service) setContactService(options.service);
    if (options?.market) setContactMarket(options.market);
    navigateTo("contact");
  };
  const solutionPlatform = getSolutionPlatform(routeParam);
  const solutionDetail = getSolutionDetail(routeParam);
  return /* @__PURE__ */ jsx(ErrorBoundary, { children: /* @__PURE__ */ jsxs(
    "div",
    {
      className: "app-shell min-h-screen flex flex-col bg-white text-slate-900",
      "data-theme": theme,
      children: [
        /* @__PURE__ */ jsx(
          AgencyHeader,
          {
            currentPage: route,
            onNavigatePage: navigateTo,
            theme,
            onToggleTheme: () => setTheme((current) => current === "light" ? "dark" : "light")
          }
        ),
        /* @__PURE__ */ jsxs("main", { className: "flex-1", children: [
          route === "home" && /* @__PURE__ */ jsx(
            HomePage,
            {
              onNavigatePage: navigateTo,
              onStartConsultation: (service) => startConsultation({ service })
            }
          ),
          route === "services" && /* @__PURE__ */ jsx(
            ServicesPage,
            {
              initialServiceId: routeParam,
              onStartConsultation: (service) => startConsultation({ service }),
              onNavigateToService: (serviceId) => navigateTo("services", serviceId)
            }
          ),
          route === "solutions" && !routeParam && /* @__PURE__ */ jsx(SolutionsHubPage, {
            onNavigateSolution: (solutionId) => navigateTo("solutions", solutionId || void 0),
            onStartConsultation: () => startConsultation()
          }),
          route === "solutions" && routeParam === "salesforce" && /* @__PURE__ */ jsx(SalesforcePage, {
            onNavigateSolution: (solutionId) => navigateTo("solutions", solutionId),
            onStartConsultation: () => startConsultation({ service: "Integration & Customization" })
          }),
          route === "solutions" && solutionPlatform && routeParam !== "salesforce" && /* @__PURE__ */ jsx(PlatformSolutionsPage, {
            platformId: solutionPlatform.id,
            onNavigateSolution: (solutionId) => navigateTo("solutions", solutionId || void 0),
            onStartConsultation: () => startConsultation({ service: solutionPlatform.id === "shopify-ecommerce" ? "Web Development" : "Integration & Customization" })
          }),
          route === "solutions" && solutionDetail && /* @__PURE__ */ jsx(SolutionDetailPage, {
            solutionId: solutionDetail.id,
            onNavigateSolution: (solutionId) => navigateTo("solutions", solutionId || void 0),
            onStartConsultation: () => startConsultation({ service: solutionDetail.platformId === "shopify-ecommerce" ? "Web Development" : "Integration & Customization" })
          }),
          route === "solutions" && routeParam && !solutionPlatform && !solutionDetail && /* @__PURE__ */ jsx(SolutionsHubPage, {
            onNavigateSolution: (solutionId) => navigateTo("solutions", solutionId || void 0),
            onStartConsultation: () => startConsultation()
          }),
          route === "work" && /* @__PURE__ */ jsx(
            WorkPage,
            {
              initialDemoId: routeParam,
              onStartConsultation: (service) => startConsultation({ service })
            }
          ),
          route === "industries" && /* @__PURE__ */ jsx(
            IndustriesPage,
            {
              onStartConsultation: (market) => startConsultation({ market })
            }
          ),
          route === "insights" && /* @__PURE__ */ jsx(
            InsightsPage,
            {
              initialPlaybookId: routeParam,
              onStartConsultation: () => startConsultation()
            }
          ),
          route === "about" && /* @__PURE__ */ jsx(AboutPage, { onStartConsultation: () => startConsultation() }),
          route === "contact" && /* @__PURE__ */ jsx(
            ContactPage,
            {
              initialService: contactService,
              initialMarket: contactMarket
            }
          )
        ] }),
        /* @__PURE__ */ jsx(AgencyFooter, {
          onNavigatePage: navigateTo,
          onCookieSettingsClick: () => setCookieSettingsOpen(true)
        }),
        /* @__PURE__ */ jsx(CookieConsent, {
          theme,
          onPreferencesChange: setCookiePreferences,
          settingsOpen: cookieSettingsOpen,
          onSettingsOpenChange: setCookieSettingsOpen
        }),
        /* @__PURE__ */ jsx(ToastViewport, { theme })
      ]
    }
  ) });
}
export {
  App as default
};
