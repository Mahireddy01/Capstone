import { expect, test } from 'vitest'
import { csvCell, toCsv } from './csv.js'

test('escapes quotes and blocks spreadsheet formulas', () => {
  expect(csvCell('say "hi"')).toBe('"say ""hi"""')
  expect(csvCell('=1+1')).toBe(`"'=1+1"`)
  expect(toCsv([['a', 1], ['b', 2]])).toBe('"a","1"\r\n"b","2"')
})
