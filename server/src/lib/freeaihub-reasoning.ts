export type ReasoningMode = 'instant' | 'balanced' | 'thinking' | 'deep-thinking' | 'expert';
export type AgentRole = 'Analyzer' | 'Planner' | 'Researcher' | 'Solver' | 'Alternative Solver' | 'Programmer' | 'Code Reviewer' | 'Tester' | 'Critic' | 'Fact Checker' | 'Security Reviewer' | 'Verifier' | 'Synthesizer';
export interface AgentStep { id: string; role: AgentRole; dependsOn: string[] }
export const callLimits: Readonly<Record<ReasoningMode, number>> = Object.freeze({ instant: 1, balanced: 3, thinking: 5, 'deep-thinking': 10, expert: 20 });
export function planReasoning(mode: ReasoningMode): AgentStep[] {
  const roles: Record<ReasoningMode, AgentRole[]> = {
    instant: ['Solver'],
    balanced: ['Solver', 'Verifier', 'Synthesizer'],
    thinking: ['Planner', 'Solver', 'Alternative Solver', 'Verifier', 'Synthesizer'],
    'deep-thinking': ['Planner', 'Solver', 'Alternative Solver', 'Critic', 'Verifier', 'Synthesizer'],
    expert: ['Analyzer', 'Planner', 'Solver', 'Alternative Solver', 'Critic', 'Verifier', 'Synthesizer'],
  };
  return roles[mode].map((role, i) => ({ id: String(i), role, dependsOn: i ? [String(i-1)] : [] }));
}
/** Shared per-run attempt budget; callers must reserve before every dispatch, including retries. */
export class AttemptBudget {
  private used = 0;
  constructor(readonly limit: number, readonly signal?: AbortSignal) {
    if (!Number.isSafeInteger(limit) || limit < 1 || limit > 20) throw new Error('Invalid attempt limit');
  }
  reserve(): void {
    this.signal?.throwIfAborted();
    if (this.used >= this.limit) throw new Error('Reasoning attempt budget exhausted');
    this.used++;
  }
  get remaining(): number { return this.limit - this.used; }
}
