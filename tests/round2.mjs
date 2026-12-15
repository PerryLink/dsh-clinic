// Round-2 regression tests for the audit fixes in dsh-clinic.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { Doctor } from '../lib/framework.mjs'
import { addSmokeChecks } from '../lib/checks-smoke.mjs'
import { addChecks as addRuntimeChecks } from '../lib/checks-runtime.mjs'
import { addChecks as addCordisChecks } from '../lib/checks-cordis.mjs'
import { sanitizedEnv } from '../lib/util.mjs'

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'doctor-round2-'))
try {
  // sanitizedEnv strips credentials but keeps operational variables and explicit overrides.
  process.env.DOCTOR_ROUND2_SECRET = 'must-not-leak'
  const env = sanitizedEnv({ DSH_HOME: '/tmp/x' })
  assert.equal(env.DOCTOR_ROUND2_SECRET, undefined, 'secret env leaked')
  assert.equal(env.DSH_HOME, '/tmp/x', 'explicit override missing')
  assert.ok('PATH' in env || 'Path' in env, 'operational PATH missing')
  delete process.env.DOCTOR_ROUND2_SECRET
  console.log('PASS sanitizedEnv strips secrets and keeps PATH/overrides')

  // D1 must fail unsupported-host instead of falling back to a hardcoded old host version.
  const smokeRepo = path.join(root, 'smoke-repo')
  fs.mkdirSync(smokeRepo, { recursive: true })
  fs.writeFileSync(path.join(smokeRepo, 'package.json'), JSON.stringify({ name: 'dsh-doctor-round2-fixture', version: '1.0.0', description: 'x', license: 'MIT' }))
  fs.writeFileSync(path.join(smokeRepo, 'index.js'), 'export const name = "fixture"\n')
  fs.writeFileSync(path.join(smokeRepo, 'README.md'), '# fixture\n')
  const logDir = path.join(root, 'logs')
  fs.mkdirSync(logDir, { recursive: true })
  const smokeCtx = { repoPath: smokeRepo, pkgName: 'dsh-doctor-round2-fixture', logDir, sandboxRoots: [] }
  const smokeDoctor = new Doctor()
  addSmokeChecks(smokeDoctor, smokeCtx, { dshVersion: null })
  const d0 = await smokeDoctor.checks.find(c => c.name.startsWith('D0 ')).fn(smokeCtx)
  assert.equal(d0.status, 'pass', 'D0 npm pack failed: ' + JSON.stringify(d0))
  const d1 = await smokeDoctor.checks.find(c => c.name.startsWith('D1 ')).fn(smokeCtx)
  assert.equal(d1.status, 'fail')
  assert.equal(d1.category, 'unsupported-host')
  assert.match(d1.message, /不回落硬编码旧版本/)
  for (const dir of smokeCtx.sandboxRoots) fs.rmSync(dir, { recursive: true, force: true })
  console.log('PASS D1 fails unsupported-host without a hardcoded host fallback')

  // X3 must accept a glob in files[] that covers the declared patch (same rule as R7).
  const x3Repo = path.join(root, 'x3-repo')
  fs.mkdirSync(path.join(x3Repo, 'patches'), { recursive: true })
  fs.writeFileSync(path.join(x3Repo, 'patches', 'plugin.yml'), '[]\n')
  const x3Doctor = new Doctor()
  const x3Ctx = { repoPath: x3Repo, pkg: { name: 'x3-fixture', files: ['patches/*.yml'], dsh: { bundle: { patch: './patches/plugin.yml' } } } }
  addRuntimeChecks(x3Doctor, x3Ctx)
  const x3 = await x3Doctor.checks.find(c => c.name.startsWith('X3 ')).fn(x3Ctx)
  assert.equal(x3.status, 'pass', 'X3 rejected glob-covered patch: ' + JSON.stringify(x3))
  console.log('PASS X3 uses the shared files glob matcher')

  // K12 scans the generated host surface, not only the small hand-written set.
  const k12Repo = path.join(root, 'k12-repo')
  fs.mkdirSync(path.join(k12Repo, 'src'), { recursive: true })
  fs.writeFileSync(path.join(k12Repo, 'src', 'index.js'), "ctx.provide('skills', {})\n")
  const k12Doctor = new Doctor()
  const k12Ctx = { repoPath: k12Repo, pkg: { name: 'k12-fixture', dsh: {} }, hostVersions: [], coverage: {} }
  addCordisChecks(k12Doctor, k12Ctx)
  const k12 = await k12Doctor.checks.find(c => c.name.startsWith('K12 ')).fn(k12Ctx)
  assert.equal(k12.status, 'warn', 'K12 missed a generated host service key: ' + JSON.stringify(k12))
  console.log('PASS K12 includes generated host service keys')

  // K14 sees root-level index files of flat-layout plugin siblings.
  const ws = path.join(root, 'family')
  for (const [name, key] of [['dsh-round2-alpha', 'round2Shared'], ['dsh-round2-beta', 'round2Shared']]) {
    const dir = path.join(ws, name)
    fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name, version: '1.0.0', dsh: { manifestVersion: 1 } }))
    fs.writeFileSync(path.join(dir, 'index.mjs'), `ctx.provide('${key}', {})\n`)
  }
  const k14Repo = path.join(ws, 'dsh-round2-alpha')
  const k14Doctor = new Doctor()
  const k14Ctx = { repoPath: k14Repo, pkg: JSON.parse(fs.readFileSync(path.join(k14Repo, 'package.json'), 'utf8')), workspaceRoot: ws, hostVersions: [], coverage: {} }
  addCordisChecks(k14Doctor, k14Ctx)
  const k14 = await k14Doctor.checks.find(c => c.name.startsWith('K14 ')).fn(k14Ctx)
  assert.equal(k14.status, 'warn', 'K14 missed root-level index files: ' + JSON.stringify(k14))
  assert.match(k14.message, /round2Shared/)
  console.log('PASS K14 scans root-level index files')
} finally {
  fs.rmSync(root, { recursive: true, force: true })
}