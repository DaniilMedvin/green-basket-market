import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { goods } from '../data/goods.ts'
import { months, seasonal } from '../data/season.ts'
import { inSeason } from './inSeason.ts'

test('границы сезона внутри года входят в сезон', () => {
  const s = { from: 5, to: 6 }
  assert.deepEqual([4, 5, 6, 7].map((m) => inSeason(s, m)), [false, true, true, false])
})

test('сезон переходит через Новый год', () => {
  const s = { from: 8, to: 4 }
  assert.deepEqual([7, 8, 11, 0, 4, 5].map((m) => inSeason(s, m)), [false, true, true, true, true, false])
})

test('в каждом месяце что-то есть', () => {
  months.forEach((name, m) => assert.ok(seasonal.some((s) => inSeason(s, m)), name))
})

test('у каждого продукта есть фото', () => {
  for (const { id } of [...goods, ...seasonal]) assert.ok(existsSync(`public/img/${id}.webp`), id)
})
