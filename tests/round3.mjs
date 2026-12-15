// Round-3 regression tests for dsh-clinic K4 precision.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { Doctor } from '../lib/framework.mjs'
import { addChecks as addCordisChecks } from '../lib/checks-cordis.mjs'

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'doctor-round3-'))
try {
  const repo = path.join(root, 'k4-repo')
  fs.mkdirSync(path.join(repo, 'src'), { recursive: true })
  fs.writeFileSync(path.join(repo, 'package.json'), JSON.stringify({ name: 'k4-fixture', version: '1.0.0' }))
  fs.writeFileSync(path.join(repo, 'src', 'false-positive.js'), [
    "import Schema from '@deepseek-ai/schemastery'",
    'export const Config = Schema.object({ name: Schema.string(), count: Schema.number() })',
    'export const helper = (value) => value + 1',
    '// a callback next to a schema is not a function value inside the schema',
    'export const run = async () => helper(1)',
  ].join('\n'))
  fs.writeFileSync(path.join(repo, 'src', 'string-and-comment.js'), [
    "import Schema from '@deepseek-ai/schemastery'",
    'export const Config = Schema.object({',
    "  hint: Schema.string().description('use () => here'),",
    '  // (x) => x is only a comment inside the schema call',
    '})',
  ].join('\n'))
  fs.writeFileSync(path.join(repo, 'src', 'real-hit.js'), [
    "import Schema from '@deepseek-ai/schemastery'",
    'export const Config = Schema.object({',
    '  name: Schema.string(),',
    '  callback: () => 42,',
    '})',
    'export const nested = Schema.intersect([',
    '  Schema.object({ inner: Schema.object({ fn: function () {} }) }),',
    '])',
  ].join('\n'))
  const doctor = new Doctor()
  const ctx = { repoPath: repo, pkg: { name: 'k4-fixture', dsh: {} }, hostVersions: [], coverage: {} }
  addCordisChecks(doctor, ctx)
  const k4 = await doctor.checks.find(c => c.name.startsWith('K4 ')).fn(ctx)
  assert.equal(k4.status, 'warn', 'K4 should flag real function values in schema bodies: ' + JSON.stringify(k4))
  assert.match(k4.message, /real-hit\.js:4/,
    'K4 should report the exact line of the direct arrow value')
  assert.match(k4.message, /real-hit\.js:7/,
    'K4 should report the nested function expression line')
  assert.doesNotMatch(k4.message, /false-positive\.js/,
    'K4 must not flag an unrelated arrow function in the same file')
  assert.doesNotMatch(k4.message, /string-and-comment\.js/,
    'K4 must ignore arrows inside strings and comments')
  console.log('PASS K4 flags only function values inside Schema call bodies (with lines)')
} finally {
  fs.rmSync(root, { recursive: true, force: true })
}