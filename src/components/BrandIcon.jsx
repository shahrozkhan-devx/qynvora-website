import {
  siAppstore,
  siAstro,
  siContentful,
  siExpress,
  siFlutter,
  siGithub,
  siGoogleanalytics,
  siGoogleplay,
  siGooglesearchconsole,
  siJavascript,
  siKotlin,
  siMake,
  siN8n,
  siNodedotjs,
  siNextdotjs,
  siPostgresql,
  siReact,
  siSanity,
  siShopify,
  siStoryblok,
  siSwift,
  siTailwindcss,
  siVercel,
  siWordpress,
  siZapier,
} from 'simple-icons';
import playwrightLogo from '../assets/brands/playwright.svg';
import salesforceLogo from '../assets/brands/salesforce.svg';
import slackLogo from '../assets/brands/slack.svg';

const BRAND_ICONS = {
  appstore: siAppstore,
  astro: siAstro,
  contentful: siContentful,
  express: siExpress,
  flutter: siFlutter,
  github: siGithub,
  googleanalytics: siGoogleanalytics,
  googleplay: siGoogleplay,
  googlesearchconsole: siGooglesearchconsole,
  javascript: siJavascript,
  kotlin: siKotlin,
  make: siMake,
  n8n: siN8n,
  nodejs: siNodedotjs,
  nextjs: siNextdotjs,
  postgresql: siPostgresql,
  react: siReact,
  sanity: siSanity,
  shopify: siShopify,
  storyblok: siStoryblok,
  swift: siSwift,
  tailwindcss: siTailwindcss,
  vercel: siVercel,
  wordpress: siWordpress,
  zapier: siZapier,
};

export const BrandIcon = ({ brand, className = '' }) => {
  if (brand === 'microsoft') {
    return (
      <svg
        aria-hidden="true"
        className={className}
        viewBox="0 0 24 24"
        focusable="false"
      >
        <path fill="#f25022" d="M1 1h10v10H1z" />
        <path fill="#7fba00" d="M13 1h10v10H13z" />
        <path fill="#00a4ef" d="M1 13h10v10H1z" />
        <path fill="#ffb900" d="M13 13h10v10H13z" />
      </svg>
    );
  }

  const image = {
    playwright: playwrightLogo,
    salesforce: salesforceLogo,
    slack: slackLogo,
  }[brand];
  if (image) {
    return (
      <img
        aria-hidden="true"
        className={className}
        src={image}
        alt=""
      />
    );
  }

  const icon = BRAND_ICONS[brand];
  if (!icon) return null;

  return (
    <svg
      aria-hidden="true"
      className={`${className}${icon.hex === '000000' ? ' brand-icon-monochrome' : ''}`}
      viewBox="0 0 24 24"
      focusable="false"
    >
      <path d={icon.path} fill={`#${icon.hex}`} />
    </svg>
  );
};
