import posthog from 'posthog-js';

const POSTHOG_KEY = 'phc_riz7H3stw42PTb3mpx9eeDVcHHN7H9BfrFQHwR4hp9q7';
const POSTHOG_HOST = 'https://us.i.posthog.com';

let initialized = false;

export function initPostHog(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  try {
    posthog.init(POSTHOG_KEY, {
      api_host: POSTHOG_HOST,
      person_profiles: 'identified_only',
      capture_pageview: false,
      capture_pageleave: true,
      autocapture: true,
      capture_exceptions: true,
      session_recording: {
        maskAllInputs: true,
        maskTextSelector: '[data-ph-mask]',
      },
    });
    (window as unknown as { posthog?: typeof posthog }).posthog = posthog;
  } catch {
    // Analytics must never block page rendering or form submission
  }
}

export function trackPageview(): void {
  if (typeof window === 'undefined') return;
  try {
    initPostHog();
    posthog.capture('$pageview', {
      $current_url: window.location.href,
      path: window.location.pathname,
    });
  } catch {
    // ignore
  }
}

export function trackEvent(event: string, properties?: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  try {
    initPostHog();
    posthog.capture(event, properties || {});
  } catch {
    // ignore
  }
}

export function registerAttributionProps(props: Record<string, string | undefined>): void {
  if (typeof window === 'undefined') return;
  try {
    initPostHog();
    const clean: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (v) clean[k] = v;
    }
    if (Object.keys(clean).length) {
      posthog.register(clean);
    }
  } catch {
    // ignore
  }
}
