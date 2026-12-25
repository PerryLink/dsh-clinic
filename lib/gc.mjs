/**
 * WP-05b: `dsh-clinic gc` — cleans expired `.dsh/tmp/<runId>/` directories (default 24h TTL)
 * and stale orphan scratch artifacts safely on Windows and POSIX.
 */
import { existsSync, readdirSync, rmSync, statSync } from 'node:fs'
import path from 'node:path'

/**
 * Compute recursive byte size of a file or directory (best-effort).
 * @param {string} target
 * @returns {number}
 */
function sizeOfPath(target) {
  try {
    const st = statSync(target)
    if (!st.isDirectory()) return st.size
    let total = 0
    for (const entry of readdirSync(target, { withFileTypes: true })) {
      total += sizeOfPath(path.join(target, entry.name))
    }
    return total
  } catch {
    return 0
  }
}

/**
 * Sweep expired `.dsh/tmp/<runId>` entries across one or more workspace roots.
 *
 * @param {{ roots: string[], ttlHours?: number, dryRun?: boolean, nowMs?: number }} options
 */
export function runGc(options) {
  const roots = Array.isArray(options?.roots) ? options.roots : []
  const ttlHours = typeof options?.ttlHours === 'number' && options.ttlHours >= 0 ? options.ttlHours : 24
  const dryRun = options?.dryRun === true
  const nowMs = typeof options?.nowMs === 'number' ? options.nowMs : Date.now()
  const cutoffMs = nowMs - ttlHours * 3600 * 1000

  /** @type {Array<{ path: string, bytes: number, ageHours: number }>} */
  const removed = []
  /** @type {Array<{ path: string, ageHours: number }>} */
  const kept = []
  /** @type {Array<{ path: string, error: string }>} */
  const errors = []
  let freedBytes = 0

  for (const root of roots) {
    const tmpBase = path.join(path.resolve(root), '.dsh', 'tmp')
    if (!existsSync(tmpBase)) continue
    let entries
    try {
      entries = readdirSync(tmpBase, { withFileTypes: true })
    } catch (err) {
      errors.push({ path: tmpBase, error: err instanceof Error ? err.message : String(err) })
      continue
    }

    for (const entry of entries) {
      const full = path.join(tmpBase, entry.name)
      let st
      try {
        st = statSync(full)
      } catch (err) {
        if (err && typeof err === 'object' && err.code === 'ENOENT') continue
        errors.push({ path: full, error: err instanceof Error ? err.message : String(err) })
        continue
      }
      const ageHours = Math.max(0, (nowMs - st.mtimeMs) / (3600 * 1000))
      if (st.mtimeMs <= cutoffMs) {
        const bytes = sizeOfPath(full)
        if (!dryRun) {
          try {
            rmSync(full, { recursive: true, force: true, maxRetries: 2 })
          } catch (err) {
            errors.push({ path: full, error: err instanceof Error ? err.message : String(err) })
            continue
          }
        }
        removed.push({ path: full, bytes, ageHours: Number(ageHours.toFixed(2)) })
        freedBytes += bytes
      } else {
        kept.push({ path: full, ageHours: Number(ageHours.toFixed(2)) })
      }
    }
  }

  return {
    schema: 'perrylink.clinic-gc/v1',
    dryRun,
    ttlHours,
    removed,
    kept,
    errors,
    freedBytes,
  }
}
