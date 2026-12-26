import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { runClinicFix, formatFixPlan, inferTargetsFromRepo } from '../lib/fixer.mjs'
import plugin from '../plugin.mjs'

test('runClinicFix emits OS-specific copyable commands in preview mode without executing', () => {
  let executedCount = 0
  const execCommand = () => {
    executedCount++
    return { ok: true, status: 0, stdout: 'ok', stderr: '' }
  }

  const winRes = runClinicFix({
    targets: ['ffmpeg', 'dsh-keyseam'],
    platform: 'win32',
    profile: 'web',
    probeBinary: () => false,
    probePlugin: () => false,
    execCommand,
  })
  assert.equal(winRes.dryRun, true)
  assert.equal(winRes.plan.length, 2)
  assert.match(winRes.plan[0].command, /winget install --id Gyan\.FFmpeg/)
  assert.equal(winRes.plan[1].command, 'dsh plugin --profile web add dsh-keyseam')
  assert.equal(executedCount, 0)

  const macRes = runClinicFix({
    targets: ['ffmpeg'],
    platform: 'darwin',
    probeBinary: () => false,
    execCommand,
  })
  assert.equal(macRes.plan[0].command, 'brew install ffmpeg')

  const linuxRes = runClinicFix({
    targets: ['ffmpeg'],
    platform: 'linux',
    probeBinary: () => false,
    execCommand,
  })
  assert.match(linuxRes.plan[0].command, /apt-get install -y ffmpeg/)
})

test('runClinicFix blocks execution unless approved=true, and executes when approved', () => {
  const calls = []
  const execCommand = (argv) => {
    calls.push(argv)
    return { ok: true, status: 0, stdout: 'installed', stderr: '' }
  }

  const blocked = runClinicFix({
    targets: ['rg'],
    platform: 'darwin',
    execute: true,
    approved: false,
    probeBinary: () => false,
    execCommand,
  })
  assert.equal(blocked.needsApproval, true)
  assert.equal(blocked.dryRun, true)
  assert.equal(blocked.executed.length, 0)
  assert.equal(calls.length, 0)
  assert.match(formatFixPlan(blocked), /审批拦截/)

  const ran = runClinicFix({
    targets: ['rg'],
    platform: 'darwin',
    execute: true,
    approved: true,
    probeBinary: () => false,
    execCommand,
  })
  assert.equal(ran.needsApproval, false)
  assert.equal(ran.dryRun, false)
  assert.equal(ran.executed.length, 1)
  assert.equal(ran.executed[0].ok, true)
  assert.deepEqual(calls, [['brew', 'install', 'ripgrep']])
})

test('inferTargetsFromRepo extracts dsh-* peerDependencies and known external binaries', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'clinic-fix-repo-'))
  try {
    writeFileSync(path.join(root, 'package.json'), JSON.stringify({
      name: 'dsh-avbrief',
      peerDependencies: { 'dsh-keyseam': '^0.3.0', '@deepseek-ai/dsh-tools': '^0.4.0-alpha.1' },
      dsh: { requires: ['dsh-skill'] },
    }), 'utf8')
    const targets = inferTargetsFromRepo(root)
    assert.ok(targets.includes('dsh-keyseam'))
    assert.ok(targets.includes('dsh-skill'))
    assert.ok(targets.includes('ffmpeg'))
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})

test('plugin.mjs registers clinic_fix tool and /clinic fix command', async () => {
  const tools = []
  const commands = []
  const ctx = {
    get(key) {
      if (key === 'tools') return { register: (t) => { tools.push(t); return () => {} } }
      if (key === 'commands') return { register: (c) => { commands.push(c); return () => {} } }
      return null
    },
    effect(fn) { fn() },
  }
  plugin.apply(ctx)
  assert.ok(tools.some((t) => t.name === 'clinic_fix'))
  const clinicCmd = commands.find((c) => c.name === 'clinic')
  assert.ok(clinicCmd)
  const out = await clinicCmd.handler({ rawInput: 'fix dsh-keyseam' })
  assert.equal(out.kind, 'success')
  assert.match(out.text, /dsh-clinic fix/)
})

test('runClinicFix preserves pinned plugin version and emits Windows Select-String verifyHint', () => {
  const probed = []
  const res = runClinicFix({
    targets: ['dsh-keyseam@0.3.2'],
    platform: 'win32',
    profile: 'default',
    probePlugin: (pkg) => { probed.push(pkg); return false },
  })
  assert.deepEqual(probed, ['dsh-keyseam'])
  assert.equal(res.plan.length, 1)
  assert.equal(res.plan[0].command, 'dsh plugin --profile default add dsh-keyseam@0.3.2')
  assert.equal(res.plan[0].verifyHint, 'dsh --profile default --dump-config | Select-String dsh-keyseam')
})
