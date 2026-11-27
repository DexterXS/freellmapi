/** Temporary release interlock: no provider dispatch until verified free-only policy exists. */
export function assertFreeAIHubTransportEnabled(): void {
  if (process.env.FREEAIHUB_SERVERLESS === 'true' || process.env.FREEAIHUB_STRICT_BUDGET === 'true') {
    throw Object.assign(new Error('FreeAIHub: provider dispatch disabled pending verified free-only policy'), { code: 'FREEAIHUB_BUDGET_DENIED', status: 403 });
  }
}
