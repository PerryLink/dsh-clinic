/**
 * Approval-gated interactive fixer for `dsh-clinic` (`/clinic fix` & `clinic_fix`).
 *
 * Design principles:
 * - Zero external dependencies (`node:*` built-ins only), zero `postinstall`.
 * - Default mode is strictly read-only preview (`execute: false`): inspects missing
 *   external binaries and prerequisite DSH plugins and emits OS-specific copyable
 *   remediation commands.
 * - Execution requires BOTH `execute: true` AND `approved: true` (explicit user
 *   confirmation). Commands are executed as structured `[cmd, args]` without shell
 *   interpolation (`shell: false`).
 */
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

/**
 * @typedef {{
 *   id: string,
 *   kind: 'binary' | 'plugin',
 *   label: string,
 *   binaries?: string[],
 *   commands?: Record<'win32' | 'darwin' | 'linux', { display: string, argv: string[] }>,
 *   verifyHint?: string,
 * }} FixCatalogEntry
 */

/** @type {Record<string, FixCatalogEntry>} */
export const FIX_CATALOG = {
  ffmpeg: {
    id: 'ffmpeg',
    kind: 'binary',
    label: 'FFmpeg（音视频抽取与转码，dsh-avbrief 等插件必需）',
    binaries: ['ffmpeg'],
    commands: {
      win32: { display: 'winget install --id Gyan.FFmpeg -e', argv: ['winget', 'install', '--id', 'Gyan.FFmpeg', '-e'] },
      darwin: { display: 'brew install ffmpeg', argv: ['brew', 'install', 'ffmpeg'] },
      linux: { display: 'sudo apt-get update && sudo apt-get install -y ffmpeg', argv: ['sudo', 'apt-get', 'install', '-y', 'ffmpeg'] },
    },
    verifyHint: 'ffmpeg -version',
  },
  rg: {
    id: 'rg',
    kind: 'binary',
    label: 'ripgrep (`rg`，高速全文检索前置）',
    binaries: ['rg'],
    commands: {
      win32: { display: 'winget install --id BurntSushi.ripgrep.MSVC -e', argv: ['winget', 'install', '--id', 'BurntSushi.ripgrep.MSVC', '-e'] },
      darwin: { display: 'brew install ripgrep', argv: ['brew', 'install', 'ripgrep'] },
      linux: { display: 'sudo apt-get install -y ripgrep', argv: ['sudo', 'apt-get', 'install', '-y', 'ripgrep'] },
    },
    verifyHint: 'rg --version',
  },
  git: {
    id: 'git',
    kind: 'binary',
    label: 'Git（仓库同步与版本控制前置）',
    binaries: ['git'],
    commands: {
      win32: { display: 'winget install --id Git.Git -e', argv: ['winget', 'install', '--id', 'Git.Git', '-e'] },
      darwin: { display: 'brew install git', argv: ['brew', 'install', 'git'] },
      linux: { display: 'sudo apt-get install -y git', argv: ['sudo', 'apt-get', 'install', '-y', 'git'] },
    },
    verifyHint: 'git --version',
  },
  python: {
    id: 'python',
    kind: 'binary',
    label: 'Python 3（脚本/数据辅助前置）',
    binaries: ['python3', 'python'],
    commands: {
      win32: { display: 'winget install --id Python.Python.3.12 -e', argv: ['winget', 'install', '--id', 'Python.Python.3.12', '-e'] },
      darwin: { display: 'brew install python@3.12', argv: ['brew', 'install', 'python@3.12'] },
      linux: { display: 'sudo apt-get install -y python3', argv: ['sudo', 'apt-get', 'install', '-y', 'python3'] },
    },
    verifyHint: 'python3 --version',
  },
  'typescript-language-server': {
    id: 'typescript-language-server',
    kind: 'binary',
    label: 'TypeScript Language Server（dsh-lsp-actions TS/JS 语义操作前置）',
    binaries: ['typescript-language-server'],
    commands: {
      win32: { display: 'npm install -g typescript-language-server typescript', argv: ['npm', 'install', '-g', 'typescript-language-server', 'typescript'] },
      darwin: { display: 'npm install -g typescript-language-server typescript', argv: ['npm', 'install', '-g', 'typescript-language-server', 'typescript'] },
      linux: { display: 'npm install -g typescript-language-server typescript', argv: ['npm', 'install', '-g', 'typescript-language-server', 'typescript'] },
    },
    verifyHint: 'typescript-language-server --version',
  },
  'pyright-langserver': {
    id: 'pyright-langserver',
    kind: 'binary',
    label: 'Pyright Language Server（dsh-lsp-actions Python 语义操作前置）',
    binaries: ['pyright-langserver'],
    commands: {
      win32: { display: 'npm install -g pyright', argv: ['npm', 'install', '-g', 'pyright'] },
      darwin: { display: 'npm install -g pyright', argv: ['npm', 'install', '-g', 'pyright'] },
      linux: { display: 'npm install -g pyright', argv: ['npm', 'install', '-g', 'pyright'] },
    },
    verifyHint: 'pyright-langserver --version',
  },
  tesseract: {
    id: 'tesseract',
    kind: 'binary',
    label: 'Tesseract OCR（扫描件 PDF/图片文字识别可选前置）',
    binaries: ['tesseract'],
    commands: {
      win32: { display: 'winget install --id UB-Mannheim.TesseractOCR -e', argv: ['winget', 'install', '--id', 'UB-Mannheim.TesseractOCR', '-e'] },
      darwin: { display: 'brew install tesseract', argv: ['brew', 'install', 'tesseract'] },
      linux: { display: 'sudo apt-get install -y tesseract-ocr', argv: ['sudo', 'apt-get', 'install', '-y', 'tesseract-ocr'] },
    },
    verifyHint: 'tesseract --version',
  },
}

/** @param {string} raw */
function normalizePlatform(raw) {
  if (raw === 'win32' || raw === 'darwin' || raw === 'linux') return raw
  return process.platform === 'win32' || process.platform === 'darwin' ? process.platform : 'linux'
}

/** @param {string} bin @param {'win32'|'darwin'|'linux'} platform */
export function defaultProbeBinary(bin, platform = normalizePlatform(process.platform)) {
  const finder = platform === 'win32' ? 'where' : 'which'
  const res = spawnSync(finder, [bin], { encoding: 'utf8', stdio: 'pipe', shell: false, windowsHide: true, timeout: 10_000 })
  return res.status === 0
}

/**
 * Check whether a DSH plugin appears installed in repo node_modules or profile patch.
 * @param {string} pkgName
 * @param {{ repoPath?: string | null, patchPath?: string | null }} [opts]
 */
export function defaultProbePlugin(pkgName, opts = {}) {
  if (opts.repoPath) {
    const nmPkg = path.join(path.resolve(opts.repoPath), 'node_modules', ...pkgName.split('/'), 'package.json')
    if (existsSync(nmPkg)) return true
  }
  if (opts.patchPath && existsSync(opts.patchPath)) {
    try {
      const content = readFileSync(opts.patchPath, 'utf8')
      if (content.includes(pkgName)) return true
    } catch {
      // ignore unreadable patch file
    }
  }
  return false
}

/**
 * Extract prerequisite DSH plugins and declared external binaries from a repo's package.json.
 * @param {string} repoPath
 * @returns {string[]}
 */
export function inferTargetsFromRepo(repoPath) {
  const pkgPath = path.join(path.resolve(repoPath), 'package.json')
  if (!existsSync(pkgPath)) return []
  try {
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
    /** @type {Set<string>} */
    const targets = new Set()
    const peers = pkg.peerDependencies && typeof pkg.peerDependencies === 'object' ? Object.keys(pkg.peerDependencies) : []
    for (const dep of peers) {
      if (dep.startsWith('dsh-') && dep !== pkg.name) targets.add(dep)
    }
    const reqs = Array.isArray(pkg.dsh?.requires) ? pkg.dsh.requires : []
    for (const item of reqs) {
      if (typeof item === 'string' && item.trim()) targets.add(item.trim())
    }
    if (pkg.name === 'dsh-avbrief') targets.add('ffmpeg')
    if (pkg.name === 'dsh-lsp-actions') targets.add('typescript-language-server')
    return [...targets]
  } catch {
    return []
  }
}

/**
 * Execute a single structured argv command safely (`shell: false`).
 * @param {string[]} argv
 */
export function defaultExecCommand(argv) {
  if (!Array.isArray(argv) || argv.length === 0) {
    return { ok: false, status: -1, stdout: '', stderr: 'empty argv' }
  }
  const res = spawnSync(argv[0], argv.slice(1), { encoding: 'utf8', stdio: 'pipe', shell: false, windowsHide: true, timeout: 120_000 })
  return {
    ok: res.status === 0,
    status: typeof res.status === 'number' ? res.status : -1,
    stdout: (res.stdout ?? '').trim(),
    stderr: (res.stderr ?? '').trim() || (res.error ? res.error.message : ''),
  }
}

/**
 * Build (and optionally execute after explicit approval) a remediation plan for
 * missing external tools or prerequisite DSH plugins.
 *
 * @param {{
 *   targets?: string[],
 *   repoPath?: string | null,
 *   patchPath?: string | null,
 *   profile?: string,
 *   platform?: string,
 *   execute?: boolean,
 *   approved?: boolean,
 *   probeBinary?: (bin: string, platform: 'win32'|'darwin'|'linux') => boolean,
 *   probePlugin?: (pkg: string, opts: { repoPath?: string | null, patchPath?: string | null }) => boolean,
 *   execCommand?: (argv: string[]) => { ok: boolean, status: number, stdout: string, stderr: string },
 * }} [options]
 */
export function runClinicFix(options = {}) {
  const platform = normalizePlatform(options.platform ?? process.platform)
  const profile = typeof options.profile === 'string' && options.profile.trim() ? options.profile.trim() : 'web'
  const execute = options.execute === true
  const approved = options.approved === true
  const probeBinary = options.probeBinary ?? defaultProbeBinary
  const probePlugin = options.probePlugin ?? defaultProbePlugin
  const execCommand = options.execCommand ?? defaultExecCommand

  /** @type {Set<string>} */
  const rawTargets = new Set()
  if (Array.isArray(options.targets)) {
    for (const t of options.targets) {
      if (typeof t === 'string' && t.trim()) rawTargets.add(t.trim())
    }
  }
  if (typeof options.repoPath === 'string' && options.repoPath.trim()) {
    for (const t of inferTargetsFromRepo(options.repoPath)) rawTargets.add(t)
  }
  // If user gave no targets and no repoPath, inspect baseline binaries.
  if (rawTargets.size === 0) {
    rawTargets.add('git')
    rawTargets.add('rg')
  }

  /** @type {Array<{ id: string, kind: 'binary' | 'plugin', status: 'present' }>} */
  const satisfied = []
  /** @type {Array<{ id: string, kind: 'binary' | 'plugin', label: string, command: string, argv: string[], verifyHint: string }>} */
  const plan = []
  /** @type {string[]} */
  const unknown = []

  for (const target of rawTargets) {
    const known = FIX_CATALOG[target]
    if (known && known.kind === 'binary') {
      const present = (known.binaries ?? [target]).some((b) => probeBinary(b, platform))
      if (present) {
        satisfied.push({ id: target, kind: 'binary', status: 'present' })
      } else {
        const cmd = known.commands?.[platform]
        if (cmd) {
          plan.push({
            id: target,
            kind: 'binary',
            label: known.label,
            command: cmd.display,
            argv: cmd.argv,
            verifyHint: known.verifyHint ?? `${target} --version`,
          })
        }
      }
      continue
    }

    if (target.startsWith('dsh-') || target.startsWith('@perrylink/dsh-')) {
      // Support version-pinned plugin specs such as `dsh-keyseam@0.3.2` or `@perrylink/dsh-foo@1.0.0`.
      const atIdx = target.lastIndexOf('@')
      const barePkg = atIdx > 0 ? target.slice(0, atIdx) : target
      const present = probePlugin(barePkg, { repoPath: options.repoPath, patchPath: options.patchPath })
      if (present) {
        satisfied.push({ id: target, kind: 'plugin', status: 'present' })
      } else {
        const verifyHint = platform === 'win32'
          ? `dsh --profile ${profile} --dump-config | Select-String ${barePkg}`
          : `dsh --profile ${profile} --dump-config | grep ${barePkg}`
        plan.push({
          id: target,
          kind: 'plugin',
          label: `DSH 前置插件 ${target}`,
          command: `dsh plugin --profile ${profile} add ${target}`,
          argv: ['dsh', 'plugin', '--profile', profile, 'add', target],
          verifyHint,
        })
      }
      continue
    }

    unknown.push(target)
  }

  const needsApproval = execute && !approved && plan.length > 0
  /** @type {Array<{ id: string, command: string, ok: boolean, status: number, stdout: string, stderr: string }>} */
  const executed = []

  if (execute && approved && plan.length > 0) {
    for (const step of plan) {
      const res = execCommand(step.argv)
      executed.push({
        id: step.id,
        command: step.command,
        ok: res.ok,
        status: res.status,
        stdout: res.stdout,
        stderr: res.stderr,
      })
    }
  }

  return {
    schema: 'perrylink.clinic-fix/v1',
    platform,
    profile,
    dryRun: !(execute && approved),
    approved,
    needsApproval,
    satisfied,
    plan,
    unknown,
    executed,
  }
}

/**
 * Render a human-readable plan / result for `/clinic fix`.
 * @param {ReturnType<typeof runClinicFix>} result
 */
export function formatFixPlan(result) {
  const lines = [
    `dsh-clinic fix (${result.platform}, profile=${result.profile}, mode=${result.dryRun ? 'preview' : 'executed'})`,
  ]

  if (result.satisfied.length > 0) {
    lines.push(`已就绪 (${result.satisfied.length}): ${result.satisfied.map((s) => s.id).join(', ')}`)
  }

  if (result.plan.length === 0 && result.unknown.length === 0) {
    lines.push('所有检查项均已就绪，无需修复。')
    return lines.join('\n')
  }

  if (result.plan.length > 0) {
    lines.push('')
    lines.push(`待修复项 (${result.plan.length})：`)
    for (const [idx, step] of result.plan.entries()) {
      lines.push(`  ${idx + 1}. [${step.kind}] ${step.id} — ${step.label}`)
      lines.push(`     建议命令: ${step.command}`)
      lines.push(`     验证方式: ${step.verifyHint}`)
    }
  }

  if (result.unknown.length > 0) {
    lines.push('')
    lines.push(`未内置修复配方的目标: ${result.unknown.join(', ')}`)
  }

  if (result.needsApproval) {
    lines.push('')
    lines.push('[审批拦截] 已请求执行修复，但缺少显式用户确认（approved=true / --approve）。未执行任何外部命令；请先核对上方命令后确认再执行。')
  } else if (result.dryRun && result.plan.length > 0) {
    lines.push('')
    lines.push('[仅预览] 以上命令尚未自动执行。可直接复制到终端运行，或显式确认后使用 `/clinic fix --approve <目标...>` 执行。')
  } else if (result.executed.length > 0) {
    lines.push('')
    lines.push('执行结果：')
    for (const r of result.executed) {
      lines.push(`  - ${r.id}: ${r.ok ? 'PASS' : `FAIL (exit ${r.status})`} | ${r.command}`)
      if (!r.ok && r.stderr) lines.push(`    stderr: ${r.stderr}`)
    }
  }

  return lines.join('\n')
}
