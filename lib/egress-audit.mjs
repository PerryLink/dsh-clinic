/**
 * WP-04b: Host-level Egress Configuration Audit for `dsh-clinic /doctor`.
 *
 * Reads `$DSH_HOME/profiles/<profile>/cordis.patch.yml` and operator-declared
 * `DSH_AIRGAPPED=1` to classify end-to-end data egress honestly:
 *   - `E2E-Airgapped`: ONLY when local/loopback model endpoint or `dsh-local-ai`
 *     is detected AND operator explicitly sets `DSH_AIRGAPPED=1` AND no cloud
 *     endpoint URLs are present.
 *   - `LLM-Cloud-Egress`: when a non-loopback remote model endpoint is found.
 *   - `Egress: Unknown (Host-Managed)`: default when config is absent or ambiguous.
 */
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

const LOOPBACK_HOST_RE = /^(?:127\.0\.0\.1|localhost|\[?::1\]?|0\.0\.0\.0)$/i
const URL_RE = /\bhttps?:\/\/([^\s/'":]+)(?::\d+)?/gi

/**
 * Inspect a host `cordis.patch.yml` and environment flags to report egress posture.
 *
 * @param {{ dshHome?: string, profile?: string, patchPath?: string, env?: Record<string, string | undefined> }} [options]
 */
export function auditHostEgress(options = {}) {
  const env = options.env ?? process.env
  const profile = options.profile ?? 'web'
  const dshHome = options.dshHome ?? env.DSH_HOME ?? ''
  const patchPath =
    options.patchPath ??
    (dshHome ? path.join(dshHome, 'profiles', profile, 'cordis.patch.yml') : '')

  const airgappedFlag = env.DSH_AIRGAPPED === '1'
  const findings = []

  if (!patchPath || !existsSync(patchPath)) {
    return {
      schema: 'perrylink.egress-audit/v1',
      axis2Boundary: 'Egress: Unknown (Host-Managed)',
      airgappedFlag,
      patchPath: patchPath || null,
      patchFound: false,
      localAiDetected: false,
      cloudHosts: [],
      loopbackHosts: [],
      findings: [
        'Host cordis.patch.yml not found; cannot verify model endpoint egress. Treating as Host-Managed (NOT E2E-Airgapped).',
      ],
    }
  }

  const raw = readFileSync(patchPath, 'utf8')
  const localAiDetected = /\bdsh-local-ai\b/.test(raw)
  /** @type {Set<string>} */
  const cloudHosts = new Set()
  /** @type {Set<string>} */
  const loopbackHosts = new Set()

  URL_RE.lastIndex = 0
  let match
  while ((match = URL_RE.exec(raw)) !== null) {
    const host = match[1]
    if (LOOPBACK_HOST_RE.test(host)) {
      loopbackHosts.add(host)
    } else {
      cloudHosts.add(host)
    }
  }

  let axis2Boundary = 'Egress: Unknown (Host-Managed)'
  if (cloudHosts.size > 0) {
    axis2Boundary = 'LLM-Cloud-Egress'
    findings.push(
      `Remote host(s) detected in cordis.patch.yml: ${[...cloudHosts].join(', ')}. Sensitive medical/legal/gov/finance inputs may leave the device via the host LLM.`,
    )
    if (airgappedFlag) {
      findings.push(
        'Conflict: DSH_AIRGAPPED=1 is set, but non-loopback endpoint(s) are present in cordis.patch.yml. Refusing E2E-Airgapped classification.',
      )
    }
  } else if ((localAiDetected || loopbackHosts.size > 0) && airgappedFlag) {
    axis2Boundary = 'E2E-Airgapped'
    findings.push(
      'Local/loopback inference configuration and explicit DSH_AIRGAPPED=1 verified.',
    )
  } else if (localAiDetected || loopbackHosts.size > 0) {
    axis2Boundary = 'Egress: Unknown (Host-Managed)'
    findings.push(
      'Local/loopback inference detected, but DSH_AIRGAPPED=1 is not set; set DSH_AIRGAPPED=1 only after confirming host firewall/proxy isolation.',
    )
  } else {
    findings.push(
      'No explicit model endpoints found in cordis.patch.yml; egress remains Host-Managed.',
    )
  }

  return {
    schema: 'perrylink.egress-audit/v1',
    axis2Boundary,
    airgappedFlag,
    patchPath,
    patchFound: true,
    localAiDetected,
    cloudHosts: [...cloudHosts],
    loopbackHosts: [...loopbackHosts],
    findings,
  }
}
