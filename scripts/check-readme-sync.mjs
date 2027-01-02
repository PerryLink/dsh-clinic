// Eleven-language README sync gate: every canonical README must carry the same
// number of `## ` sections as the Chinese main, state the install command,
// contain every configuration-table key, and link to all 11 canonical files.
import { readFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const FILES = [
  'README.md',
  'README-en.md',
  'README-zh-TW.md',
  'README-ja.md',
  'README-ko.md',
  'README-hi.md',
  'README-es.md',
  'README-pt.md',
  'README-fr.md',
  'README-de.md',
  'README-ru.md',
]
const INSTALL_COMMAND = 'dsh plugin --profile web add dsh-clinic'
const CONFIG_HEADING_RE = /^##\s+(?:配置|Configuration|Config|Configuración|Configuração|Konfiguration|Конфигурация|設定|構成|구성|कॉन्फ़िगरेशन)\s*$/iu

const failures = []
const read = (file) => {
  const filePath = path.join(root, file)
  if (!existsSync(filePath)) {
    failures.push(`${file} is missing`)
    return ''
  }
  return readFileSync(filePath, 'utf8')
}

const sectionCount = (text) => (text.match(/^## /gmu) ?? []).length

const configKeysOf = (text) => {
  const lines = text.split(/\r?\n/u)
  const start = lines.findIndex(line => CONFIG_HEADING_RE.test(line.trim()))
  if (start === -1) return []
  const end = lines.findIndex((line, index) => index > start && /^##\s+/u.test(line))
  const section = lines.slice(start, end === -1 ? undefined : end)
  const keys = []
  const HEADER_CELLS = new Set([
    'key', 'flag', 'option', 'name', 'setting', 'field', 'parameter', 'param',
    '键', '配置键', '配置项', '参数', '选项', '字段',
    '參數', '設定鍵', 'パラメーター', 'パラメータ', 'オプション', '매개변수', '옵션',
    'parámetro', 'parametro', 'opción', 'opcion', 'opção', 'paramètre', 'parametre',
    'schlüssel', 'параметр', 'флаг', 'पैरामीटर', 'फ़्लैग',
  ])
  for (let i = 0; i < section.length; i++) {
    const line = section[i]
    if (!line.startsWith('|')) continue
    const nextLine = section[i + 1] ?? ''
    if (/^\|\s*:?-{2,}:?\s*(?:\|\s*:?-{2,}:?\s*)+\|?\s*$/u.test(nextLine)) continue
    const cells = line.split('|').map(cell => cell.trim())
    const key = cells[1]
    if (key === undefined || key === '' || HEADER_CELLS.has(key.toLowerCase()) || /^[\s:-]+$/u.test(key)) continue
    const tokens = [...key.matchAll(/`([^`]+)`/gu)].map(match => match[1])
    if (tokens.length > 0) keys.push(...tokens)
    else keys.push(key)
  }
  return [...new Set(keys)]
}

const contents = FILES.map(read)
const source = contents[0]
if (!source) process.exit(1)
const expectedSections = sectionCount(source)
const expectedKeys = configKeysOf(source)

for (let index = 0; index < FILES.length; index++) {
  const file = FILES[index]
  const text = contents[index]
  if (!text) continue
  if (sectionCount(text) !== expectedSections) {
    failures.push(`${file}: ${sectionCount(text)} '## ' sections, expected ${expectedSections}`)
  }
  if (!text.includes(INSTALL_COMMAND)) {
    failures.push(`${file}: missing the install command`)
  }
  for (const key of expectedKeys) {
    if (!text.includes(`\`${key}\``)) failures.push(`${file}: missing the config key \`${key}\``)
  }
  for (const target of FILES) {
    if (!text.includes(`(${target})`)) {
      failures.push(`${file}: missing language switcher link to (${target})`)
    }
  }
}

if (failures.length > 0) {
  console.error('readme-sync failed:')
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}
console.log(`readme-sync: all ${FILES.length} READMEs share ${expectedSections} sections, the install command, and ${expectedKeys.length} config keys`)
