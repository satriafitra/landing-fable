import { useEffect } from 'react';
import { Platform } from 'react-native';

const WEB_CSS = `
  html {
    scroll-behavior: smooth;
    background-color: #FFFFFF;
    color: #0F1115;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
  body {
    margin: 0;
    padding: 0;
    background-color: #FFFFFF;
    color: #0F1115;
    overflow-x: clip;
    font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }
  /* R-39 base pointer cursor layer */
  a[href],
  button,
  summary,
  select,
  label[for],
  [role="button"],
  [role="link"],
  [role="tab"],
  [role="menuitem"],
  [role="option"],
  [role="switch"] {
    cursor: pointer;
  }
  :disabled,
  [aria-disabled="true"] {
    cursor: not-allowed !important;
  }
  /* R-32 high-contrast focus-visible indicator (never outline:none without replacement) */
  a:focus-visible,
  button:focus-visible,
  input:focus-visible,
  textarea:focus-visible,
  [tabindex]:focus-visible,
  [role="button"]:focus-visible,
  [role="link"]:focus-visible,
  [role="tab"]:focus-visible {
    outline: 2px solid #2563EB !important;
    outline-offset: 2px !important;
    border-radius: 3px;
  }
  [data-dark-surface="true"] :focus-visible {
    outline: 2px solid #FFFFFF !important;
    outline-offset: 2px !important;
  }
  /* Skip link */
  .gridlab-skip-link {
    position: fixed;
    top: -64px;
    left: 16px;
    z-index: 9999;
    background: #0F1115;
    color: #FFFFFF;
    padding: 12px 18px;
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
    border-radius: 4px;
    transition: top 0.15s ease;
  }
  .gridlab-skip-link:focus {
    top: 12px;
  }
  .gridlab-mono {
    font-variant-numeric: tabular-nums;
  }
  .gridlab-card-img {
    transition: transform 0.25s ease;
  }
  [data-product-card="true"]:hover .gridlab-card-img {
    transform: scale(1.025);
  }
  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
    [data-product-card="true"]:hover .gridlab-card-img {
      transform: none;
    }
  }
`;

export function WebAccessibilityStyles() {
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;

    document.documentElement.lang = 'id';
    document.title = 'GRIDLAB | Perlengkapan Desk Setup & Gadget Minimalis';

    if (!document.getElementById('gridlab-google-fonts')) {
      const link = document.createElement('link');
      link.id = 'gridlab-google-fonts';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }

    if (!document.getElementById('gridlab-base-styles')) {
      const style = document.createElement('style');
      style.id = 'gridlab-base-styles';
      style.textContent = WEB_CSS;
      document.head.appendChild(style);
    }
  }, []);

  return null;
}
