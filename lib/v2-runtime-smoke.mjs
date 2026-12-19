export const APPLY_LATENCY_THRESHOLD_MS = 100;

/**
 * Evaluates plugin `apply()` startup latency against the <100ms v2.0 smoke threshold.
 */
export function evaluateApplyLatency(durationMs, thresholdMs = APPLY_LATENCY_THRESHOLD_MS) {
  const ok = Number.isFinite(durationMs) && durationMs <= thresholdMs;
  return {
    ok,
    durationMs,
    thresholdMs,
    status: ok ? 'pass' : 'fail',
    reason: ok ? undefined : `apply() took ${durationMs}ms (limit ${thresholdMs}ms)`,
  };
}

/**
 * Detects uncleaned timers or event listeners left behind after plugin dispose().
 */
export function detectResourceLeaks({ before, after }) {
  const timerDelta = (after?.activeTimers ?? 0) - (before?.activeTimers ?? 0);
  const listenerDelta = (after?.activeListeners ?? 0) - (before?.activeListeners ?? 0);
  const leaks = [];
  if (timerDelta > 0) leaks.push(`leaked_timers:${timerDelta}`);
  if (listenerDelta > 0) leaks.push(`leaked_listeners:${listenerDelta}`);
  return {
    clean: leaks.length === 0,
    timerDelta,
    listenerDelta,
    leaks,
  };
}

const SERVER_ONLY_PACKAGES = [
  '@deepseek-ai/dsh-session',
  '@deepseek-ai/dsh-tools',
  '@deepseek-ai/dsh-system-prompt',
  'node:fs',
  'node:child_process',
];

/**
 * Scans a built browser/client bundle source to verify no server-only runtime
 * values (`@deepseek-ai/*` server packages or Node core fs/child_process) leaked in.
 */
export function scanClientBundlePurity(bundleSource) {
  const source = String(bundleSource ?? '');
  const violations = [];
  for (const pkg of SERVER_ONLY_PACKAGES) {
    if (source.includes(`"${pkg}"`) || source.includes(`'${pkg}'`)) {
      violations.push(pkg);
    }
  }
  return {
    pure: violations.length === 0,
    violations,
  };
}
