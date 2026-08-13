#!/usr/bin/env node
/**
 * catalog/ のデッキ構成を本番（deck/slides.md）に流し込む。
 *
 *   pnpm run new                 … 使えるデッキ構成の一覧を表示
 *   pnpm run new tech-talk       … deck/slides.md が無ければそのままコピー
 *   pnpm run new tech-talk -f    … 既存の deck/slides.md をバックアップして上書き
 */
import { copyFileSync, existsSync, renameSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { catalogDir, deckEntry, listCatalog, printCatalog } from './catalog.mjs'

// patterns.md は 1 画面単位のカタログなので、デッキの雛形としては使わない
const entries = listCatalog({ includePatterns: false })
const args = process.argv.slice(2)
const force = args.includes('--force') || args.includes('-f')
const name = args.find(arg => !arg.startsWith('-'))

if (!name) {
  console.log('\n使えるデッキ構成:')
  printCatalog(entries, '使い方: pnpm run new <名前>')
  process.exit(0)
}

const source = join(catalogDir, `${name}.md`)
if (!entries.some(entry => entry.name === name) || !existsSync(source)) {
  console.error(`\nデッキ構成 "${name}" が見つかりません。`)
  printCatalog(entries, '使い方: pnpm run new <名前>')
  process.exit(1)
}

if (existsSync(deckEntry) && !force) {
  console.error('\ndeck/slides.md が既に存在します。')
  console.error('上書きする場合は --force を付けてください（既存ファイルはバックアップされます）。')
  console.error(`\n  pnpm run new ${name} --force\n`)
  process.exit(1)
}

if (existsSync(deckEntry)) {
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)
  const backup = join(dirname(deckEntry), `slides.${stamp}.bak.md`)
  renameSync(deckEntry, backup)
  console.log(`既存の deck/slides.md を deck/${basename(backup)} に退避しました。`)
}

copyFileSync(source, deckEntry)
console.log(`\n✓ catalog/${name}.md を deck/slides.md にコピーしました。`)
console.log('  pnpm dev で編集を開始できます。\n')
