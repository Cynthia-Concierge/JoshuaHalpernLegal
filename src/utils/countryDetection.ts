const COUNTRY_CACHE_KEY = 'detected_country';
const CACHE_DURATION = 24 * 60 * 60 * 1000;

interface CountryCache {
  country: string;
  timestamp: number;
}

export async function detectUserCountry(): Promise<string> {
  try {
    const cached = getCachedCountry();
    if (cached) return cached;

    const localeCountry = detectFromBrowserLocale();
    if (localeCountry) {
      setCachedCountry(localeCountry);
      return localeCountry;
    }

    const defaultCountry = 'US';
    setCachedCountry(defaultCountry);
    return defaultCountry;
  } catch {
    return 'US';
  }
}

function detectFromBrowserLocale(): string | null {
  try {
    const locale = navigator.language || navigator.languages?.[0];
    if (!locale) return null;
    const parts = locale.split('-');
    if (parts.length === 2) {
      const code = parts[1].toUpperCase();
      if (/^[A-Z]{2}$/.test(code)) return code;
    }
    return null;
  } catch {
    return null;
  }
}

function getCachedCountry(): string | null {
  try {
    const cached = sessionStorage.getItem(COUNTRY_CACHE_KEY);
    if (!cached) return null;
    const data: CountryCache = JSON.parse(cached);
    if (Date.now() - data.timestamp < CACHE_DURATION) return data.country;
    sessionStorage.removeItem(COUNTRY_CACHE_KEY);
    return null;
  } catch {
    return null;
  }
}

function setCachedCountry(country: string): void {
  try {
    sessionStorage.setItem(COUNTRY_CACHE_KEY, JSON.stringify({ country, timestamp: Date.now() }));
  } catch {
    // ignore
  }
}

export function clearCountryCache(): void {
  try {
    sessionStorage.removeItem(COUNTRY_CACHE_KEY);
  } catch {
    // ignore
  }
}
