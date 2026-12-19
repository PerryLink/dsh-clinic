import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateApplyLatency,
  detectResourceLeaks,
  scanClientBundlePurity,
} from '../lib/v2-runtime-smoke.mjs';

test('evaluateApplyLatency enforces <100ms threshold', () => {
  assert.equal(evaluateApplyLatency(42).ok, true);
  assert.equal(evaluateApplyLatency(150).ok, false);
});

test('detectResourceLeaks catches uncleaned timers and listeners after dispose', () => {
  const clean = detectResourceLeaks({
    before: { activeTimers: 2, activeListeners: 4 },
    after: { activeTimers: 2, activeListeners: 4 },
  });
  assert.equal(clean.clean, true);

  const leaky = detectResourceLeaks({
    before: { activeTimers: 2, activeListeners: 4 },
    after: { activeTimers: 3, activeListeners: 6 },
  });
  assert.equal(leaky.clean, false);
  assert.deepEqual(leaky.leaks, ['leaked_timers:1', 'leaked_listeners:2']);
});

test('scanClientBundlePurity catches leaked server-only imports in client bundles', () => {
  assert.equal(scanClientBundlePurity('import { useState } from "react";').pure, true);
  const bad = scanClientBundlePurity('import fs from "node:fs"; import "@deepseek-ai/dsh-tools";');
  assert.equal(bad.pure, false);
  assert.ok(bad.violations.includes('node:fs'));
  assert.ok(bad.violations.includes('@deepseek-ai/dsh-tools'));
});
