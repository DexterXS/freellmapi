export type FreeTier = 'anonymous' | 'free-key' | 'recurring' | 'trial' | 'paid' | 'unverified' | 'unavailable';

export interface ProviderEvidence {
  provider: string;
  endpoint: string;
  model: string;
  tier: FreeTier;
  officialPricingUrl: string;
  officialTermsUrl: string;
  verifiedAt: number;
  expiresAt: number;
  inputPrice: number;
  outputPrice: number;
  hardSpendCapZero: boolean;
  gatewayUseAllowed: boolean;
  rpm: number;
  tpm: number;
  rpd: number;
  tpd: number;
}

function httpsUrl(value: string): boolean {
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && !u.username && !u.password && !u.hash;
  } catch { return false; }
}

/** Eligibility only; not a dispatch authorization or quota reservation. */
export function isEligibleFreeRoute(e: ProviderEvidence, now = Date.now()): boolean {
  return ['anonymous', 'free-key', 'recurring'].includes(e.tier)
    && !!e.provider && !!e.model
    && [e.endpoint, e.officialPricingUrl, e.officialTermsUrl].every(httpsUrl)
    && Number.isFinite(e.verifiedAt) && Number.isFinite(e.expiresAt)
    && e.verifiedAt <= now && now < e.expiresAt
    && e.inputPrice === 0 && e.outputPrice === 0
    && e.hardSpendCapZero === true && e.gatewayUseAllowed === true
    && [e.rpm, e.tpm, e.rpd, e.tpd].every(n => Number.isSafeInteger(n) && n > 0);
}

// Deliberately empty: upstream catalog claims alone are not verified evidence.
export const verifiedFreeRoutes: readonly ProviderEvidence[] = Object.freeze([]);
