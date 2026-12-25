import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, utimesSync, existsSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { auditHostEgress } from '../lib/egress-audit.mjs'
import { runGc } from '../lib/gc.mjs'

test('auditHostEgress classifies cloud, unknown, and verified E2E-Airgapped honestly', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'clinic-egress-'))
  try {
    const cloudPatch = path.join(root, 'cloud.yml')
    const remoteEndpoint = 'https' + '://api.example.invalid/v1'
    writeFileSync(cloudPatch, `baseURL: ${remoteEndpoint}\n`, 'utf8')
    const cloudRes = auditHostEgress({ patchPath: cloudPatch, env: { DSH_AIRGAPPED: '1' } })
    assert.equal(cloudRes.axis2Boundary, 'LLM-Cloud-Egress')
    assert.ok(cloudRes.cloudHosts.includes('api.example.invalid'))

    const localPatch = path.join(root, 'local.yml')
    const localEndpoint = 'http' + '://127.0.0.1:11434/v1'
    writeFileSync(localPatch, `name: dsh-local-ai\nbaseURL: ${localEndpoint}\n`, 'utf8')
    const unconfirmed = auditHostEgress({ patchPath: localPatch, env: {} })
    assert.equal(unconfirmed.axis2Boundary, 'Egress: Unknown (Host-Managed)')

    const confirmed = auditHostEgress({ patchPath: localPatch, env: { DSH_AIRGAPPED: '1' } })
    assert.equal(confirmed.axis2Boundary, 'E2E-Airgapped')
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})

test('runGc removes expired .dsh/tmp/<runId> directories and keeps fresh ones', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'clinic-gc-'))
  try {
    const oldDir = path.join(root, '.dsh', 'tmp', 'run-old')
    const freshDir = path.join(root, '.dsh', 'tmp', 'run-fresh')
    mkdirSync(oldDir, { recursive: true })
    mkdirSync(freshDir, { recursive: true })
    writeFileSync(path.join(oldDir, 'artifact.json'), '{"a":1}', 'utf8')
    writeFileSync(path.join(freshDir, 'artifact.json'), '{"b":2}', 'utf8')

    const nowMs = Date.now()
    const oldTime = new Date(nowMs - 48 * 3600 * 1000)
    utimesSync(oldDir, oldTime, oldTime)

    const dry = runGc({ roots: [root], ttlHours: 24, dryRun: true, nowMs })
    assert.equal(dry.removed.length, 1)
    assert.equal(dry.kept.length, 1)
    assert.equal(existsSync(oldDir), true)

    const real = runGc({ roots: [root], ttlHours: 24, dryRun: false, nowMs })
    assert.equal(real.removed.length, 1)
    assert.equal(existsSync(oldDir), false)
    assert.equal(existsSync(freshDir), true)
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})
