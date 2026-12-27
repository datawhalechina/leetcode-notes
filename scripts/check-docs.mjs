#!/usr/bin/env node
// 站点内容自检：本地链接、图片、题解结构、练一练、侧栏与附录覆盖。
// 用法：npm run check:docs（CI 在构建前执行）

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const docs = path.join(root, 'docs')

const errors = []
const warnings = []
const err = (msg) => errors.push(msg)
const warn = (msg) => warnings.push(msg)

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.vitepress' || entry.name === 'node_modules') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, out)
    else out.push(full)
  }
  return out
}

const rel = (p) => path.relative(root, p).split(path.sep).join('/')
const mdFiles = walk(docs).filter((f) => f.endsWith('.md'))

// ---------- 1. 本地链接与图片 ----------
function stripCode(src) {
  return src
    .replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1\s*$/gm, '')
    .replace(/`[^`\n]*`/g, '')
}

const isExternal = (t) => /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(t)

function resolveTarget(fromFile, raw) {
  const clean = raw.split('#')[0].split('?')[0].trim()
  if (!clean) return true
  const base = clean.startsWith('/')
    ? path.join(docs, clean)
    : path.resolve(path.dirname(fromFile), clean)
  const candidates = [base]
  if (/\.html$/.test(base)) candidates.push(base.replace(/\.html$/, '.md'))
  if (!path.extname(base)) {
    candidates.push(base + '.md', path.join(base, 'index.md'), path.join(base, 'README.md'))
  }
  return candidates.some((c) => fs.existsSync(c))
}

let checkedLinks = 0
const referencedAssets = new Set()

for (const file of mdFiles) {
  const src = fs.readFileSync(file, 'utf8')
  const body = stripCode(src)
  const targets = []

  // markdown [text](target) / ![alt](target)（alt 里可能有方括号，所以只匹配目标）
  for (const m of body.matchAll(/\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)) {
    targets.push({ target: m[1], kind: 'md' })
  }
  // 内嵌 HTML 的 href / src
  for (const m of body.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)) {
    targets.push({ target: m[1], kind: 'html' })
  }

  for (const { target } of targets) {
    if (!target || target.startsWith('#') || isExternal(target)) continue
    checkedLinks++
    if (!resolveTarget(file, target)) {
      err(`死链/坏图：${rel(file)} -> ${target}`)
      continue
    }
    const clean = target.split('#')[0].split('?')[0]
    const full = clean.startsWith('/')
      ? path.join(docs, clean)
      : path.resolve(path.dirname(file), clean)
    if (/\.(?:svg|png|jpe?g|gif|webp)$/i.test(full)) referencedAssets.add(full)
  }
}

// ---------- 2. 题解结构 ----------
const solDir = path.join(docs, 'solutions')
const solFiles = fs
  .readdirSync(solDir)
  .filter((f) => /^\d{4}\.md$/.test(f))
  .sort()
const solNums = new Set(solFiles.map((f) => f.slice(0, 4)))
let totalIdeas = 0

for (const name of solFiles) {
  const file = path.join(solDir, name)
  const num = name.slice(0, 4)
  const src = fs.readFileSync(file, 'utf8')
  const where = `solutions/${name}`

  if (!new RegExp(`^# ${num}\\. \\S`).test(src)) err(`题解标题缺失或题号不符：${where}`)
  for (const h of ['题目链接', '题目大意', '解题思路']) {
    if (!new RegExp(`^## ${h}\\s*$`, 'm').test(src)) err(`缺少「## ${h}」：${where}`)
  }
  const ideas = src.split(/^### 思路.*$/m).slice(1)
  if (ideas.length === 0) err(`没有「### 思路」：${where}`)
  totalIdeas += ideas.length
  ideas.forEach((part, i) => {
    if (!/```python\n[\s\S]*?```/.test(part)) err(`思路 ${i + 1} 缺 Python 代码：${where}`)
    if (!/复杂度分析/.test(part)) err(`思路 ${i + 1} 缺复杂度分析：${where}`)
  })
  if (!/!\[[^\]]*\]\(images\/sol-\d{4}-\d+\.svg\)/.test(src) && !/\]\(images\/sol-\d{4}-\d+\.svg\)/.test(src)) {
    err(`没有引用题解配图：${where}`)
  }
}

// ---------- 3. 正文练一练 ----------
const chapterFiles = mdFiles.filter((f) => /\/ch0[0-8]\/\d{2}_\d{2}_/.test(f)).sort()
let practiceItems = 0
for (const file of chapterFiles) {
  const src = fs.readFileSync(file, 'utf8')
  const m = src.match(/^## 练一练\s*$/m)
  if (!m) {
    err(`缺少「## 练一练」：${rel(file)}`)
    continue
  }
  const tail = src.slice(m.index)
  const next = tail.slice(5).search(/^## /m)
  const block = next === -1 ? tail : tail.slice(0, next + 5)
  const lines = block.split('\n')
  const starts = []
  lines.forEach((line, i) => {
    if (/^(?:\d+\. \*\*\[|\*\*[①②])/.test(line)) starts.push(i)
  })
  if (starts.length !== 2) err(`练一练应为 2 题，实际 ${starts.length} 题：${rel(file)}`)
  starts.forEach((s, idx) => {
    const chunk = lines.slice(s, starts[idx + 1] ?? lines.length).join('\n')
    practiceItems++
    const sol = chunk.match(/\(\.\.\/solutions\/(\d{4})\.md\)/)
    if (!sol) err(`练一练缺站内题解链接：${rel(file)} 第 ${idx + 1} 题`)
    else if (!solNums.has(sol[1])) err(`练一练指向不存在的题解 ${sol[1]}：${rel(file)}`)
    if (!/leetcode\.cn\/problems\//.test(chunk)) err(`练一练缺力扣原题链接：${rel(file)} 第 ${idx + 1} 题`)
    if (!/示例/.test(chunk)) err(`练一练缺示例：${rel(file)} 第 ${idx + 1} 题`)
  })
}

// ---------- 4. 侧栏与配置链接 ----------
function readSidebarLinks(file) {
  const src = fs.readFileSync(path.join(docs, '.vitepress', file), 'utf8')
  return [...src.matchAll(/link:\s*'(\/[^']+)'/g)].map((m) => m[1])
}

const chapterLinks = readSidebarLinks('sidebar.ts')
const solutionLinks = readSidebarLinks('solutions.ts')
for (const link of [...chapterLinks, ...solutionLinks]) {
  if (!resolveTarget(path.join(docs, 'index.md'), link)) err(`侧栏链接失效：${link}`)
}
const sidebarChapters = new Set(chapterLinks.map((l) => l.replace(/^\//, '')))
for (const file of [...chapterFiles, ...mdFiles.filter((f) => /\/appendix\//.test(f))]) {
  const id = rel(file).replace(/^docs\//, '').replace(/\.md$/, '')
  if (!sidebarChapters.has(id)) err(`页面未进入侧栏：${rel(file)}`)
}
const solutionItems = solutionLinks.filter((l) => /^\/solutions\/\d{4}$/.test(l))
if (!solutionLinks.includes('/solutions/')) err('题解侧栏缺少索引页入口 /solutions/')
if (solutionItems.length !== solFiles.length) {
  err(`题解侧栏 ${solutionItems.length} 题，题解文件 ${solFiles.length} 篇，数量不一致`)
}

// ---------- 5. 附录 B 覆盖 ----------
const appendixB = path.join(docs, 'appendix', 'b_categories_list.md')
if (!fs.existsSync(appendixB)) {
  err('缺少附录 B：appendix/b_categories_list.md')
} else {
  const nums = [...fs.readFileSync(appendixB, 'utf8').matchAll(/\]\(\.\.\/solutions\/(\d{4})\.md\)/g)].map((m) => m[1])
  const seen = new Set()
  for (const n of nums) {
    if (seen.has(n)) err(`附录 B 重复收录 ${n}`)
    seen.add(n)
  }
  for (const n of solNums) if (!seen.has(n)) err(`附录 B 漏收 ${n}`)
  for (const n of seen) if (!solNums.has(n)) err(`附录 B 收录了不存在的题解 ${n}`)
}

// ---------- 6. 未引用图片（提示，不阻断） ----------
const imageFiles = walk(docs).filter((f) => /\.(?:svg|png|jpe?g|gif|webp)$/i.test(f) && /\/images\//.test(f))
for (const file of imageFiles) {
  // README 横幅不在 docs 正文里引用，跳过
  if (/\/images\/readme-banner\./.test(file)) continue
  if (!referencedAssets.has(file)) warn(`图片未被引用：${rel(file)}`)
}

// ---------- 输出 ----------
console.log('文档内容自检')
console.log(`  Markdown 文件          ${mdFiles.length}`)
console.log(`  本地链接/图片          已检查 ${checkedLinks} 条`)
console.log(`  题解                   ${solFiles.length} 篇，思路共 ${totalIdeas} 个`)
console.log(`  正文                   ${chapterFiles.length} 篇，练一练 ${practiceItems} 题`)
console.log(`  题解侧栏               ${solutionItems.length} 题 + 索引页`)

if (warnings.length) {
  console.log(`\n提示（${warnings.length} 条，不阻断）：`)
  for (const w of warnings.slice(0, 20)) console.log('  - ' + w)
  if (warnings.length > 20) console.log(`  ... 其余 ${warnings.length - 20} 条略`)
}

if (errors.length) {
  console.error(`\n发现 ${errors.length} 个问题：`)
  for (const e of errors.slice(0, 50)) console.error('  ✗ ' + e)
  if (errors.length > 50) console.error(`  ... 其余 ${errors.length - 50} 条略`)
  process.exit(1)
}
console.log('\n✓ 全部检查通过')
