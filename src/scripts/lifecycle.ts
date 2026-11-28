/**
 * Script lifecycle helpers for Astro view transitions (<ClientRouter />).
 *
 * With the router, module scripts run once per session, while page content is
 * swapped on every navigation. So:
 *  - setup must re-run on `astro:page-load` (onPageLoad),
 *  - listeners on long-lived targets (window, document) must be removed when
 *    the page is swapped out, or they pile up (pageSignal).
 */

const routerEnabled = () => !!document.querySelector('meta[name="astro-view-transitions-enabled"]');

/** Run `setup` on every page view (initial load and each client-side navigation). */
export function onPageLoad(setup: () => void) {
  if (routerEnabled()) {
    document.addEventListener('astro:page-load', setup);
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup, { once: true });
  } else {
    setup();
  }
}

/**
 * An AbortSignal that fires when the current page is swapped out.
 * Pass it as `{ signal }` to addEventListener on window/document.
 */
export function pageSignal(): AbortSignal {
  const ctrl = new AbortController();
  document.addEventListener('astro:before-swap', () => ctrl.abort(), { once: true });
  return ctrl.signal;
}

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Mark an element as initialised so re-runs don't double-bind. */
export function once(el: HTMLElement, key = 'ready'): boolean {
  if (el.dataset[key]) return false;
  el.dataset[key] = 'true';
  return true;
}
