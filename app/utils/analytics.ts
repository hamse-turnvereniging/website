const measurementId = "G-0YLKMB122J";
const cookieDomain = "hamseturnvereniging.be";

declare global {
  interface Window {
    dataLayer?: IArguments[];
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

function gtag(..._args: unknown[]) {
  // The Google tag expects arguments objects in its command queue.
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
}

let initialized = false;

export function setAnalyticsConsent(granted: boolean) {
  window[`ga-disable-${measurementId}`] = !granted;
  if (!granted) {
    for (const name of ["_ga", `_ga_${measurementId.slice(2)}`]) {
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${cookieDomain}`;
    }
    return;
  }

  if (initialized) {
    gtag("event", "page_view", { send_to: measurementId });
    return;
  }

  initialized = true;
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  // GA4 enhanced measurement handles subsequent Nuxt history changes.
  gtag("config", measurementId, {
    cookie_domain: cookieDomain,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(script);
}
