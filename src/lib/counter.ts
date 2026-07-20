export type CharTypeBreakdown = {
  hiragana: number
  katakana: number
  kanji: number
  halfKana: number
  alphabet: number
  digit: number
  fullwidthAlnum: number
  space: number
  newline: number
  symbol: number
  other: number
}

export type ByteCounts = {
  utf8: number
  utf16: number
  shiftJis: number
}

const RE_HIRAGANA = /[぀-ゟ]/
const RE_KATAKANA = /[゠-ヿ]/
const RE_KANJI = /[㐀-䶿一-鿿豈-﫿]/
const RE_HALFKANA = /[｡-ﾟ]/
const RE_FULLWIDTH_ALNUM = /[０-９Ａ-Ｚａ-ｚ]/
const RE_ALPHABET = /[A-Za-z]/
const RE_DIGIT = /[0-9]/

export function countCodePoints(text: string): number {
  return [...text].length
}

export function countWithoutNewlines(text: string): number {
  return countCodePoints(text.replace(/[\r\n]/g, ''))
}

export function countWithoutWhitespace(text: string): number {
  return countCodePoints(text.replace(/\s/g, ''))
}

export function countLines(text: string): number {
  if (text.length === 0) return 0
  return text.split(/\r\n|\r|\n/).length
}

export function countWords(text: string): number {
  const trimmed = text.trim()
  if (trimmed.length === 0) return 0
  const matches = trimmed.match(/[A-Za-z0-9_'-]+/g)
  return matches ? matches.length : 0
}

export function byteCounts(text: string): ByteCounts {
  const utf8 = new TextEncoder().encode(text).length
  const utf16 = text.length * 2
  let shiftJis = 0
  for (const ch of text) {
    const cp = ch.codePointAt(0)!
    if (cp < 0x80) {
      shiftJis += 1
    } else if (cp >= 0xff61 && cp <= 0xff9f) {
      shiftJis += 1
    } else if (cp > 0xffff) {
      shiftJis += 4
    } else {
      shiftJis += 2
    }
  }
  return { utf8, utf16, shiftJis }
}

export function charTypeBreakdown(text: string): CharTypeBreakdown {
  const acc: CharTypeBreakdown = {
    hiragana: 0,
    katakana: 0,
    kanji: 0,
    halfKana: 0,
    alphabet: 0,
    digit: 0,
    fullwidthAlnum: 0,
    space: 0,
    newline: 0,
    symbol: 0,
    other: 0,
  }
  for (const ch of text) {
    if (ch === '\n' || ch === '\r') {
      acc.newline += 1
      continue
    }
    if (ch === ' ' || ch === '\t' || ch === '　') {
      acc.space += 1
      continue
    }
    if (RE_KANJI.test(ch)) acc.kanji += 1
    else if (RE_HIRAGANA.test(ch)) acc.hiragana += 1
    else if (RE_KATAKANA.test(ch)) acc.katakana += 1
    else if (RE_HALFKANA.test(ch)) acc.halfKana += 1
    else if (RE_FULLWIDTH_ALNUM.test(ch)) acc.fullwidthAlnum += 1
    else if (RE_ALPHABET.test(ch)) acc.alphabet += 1
    else if (RE_DIGIT.test(ch)) acc.digit += 1
    else if (/[!-/:-@[-`{-~]/.test(ch)) acc.symbol += 1
    else if (/[　-〿！-｠ -⁯]/.test(ch)) acc.symbol += 1
    else acc.other += 1
  }
  return acc
}

export type Stats = {
  total: number
  withoutNewlines: number
  withoutWhitespace: number
  lines: number
  words: number
  bytes: ByteCounts
  types: CharTypeBreakdown
}

export function computeStats(text: string): Stats {
  return {
    total: countCodePoints(text),
    withoutNewlines: countWithoutNewlines(text),
    withoutWhitespace: countWithoutWhitespace(text),
    lines: countLines(text),
    words: countWords(text),
    bytes: byteCounts(text),
    types: charTypeBreakdown(text),
  }
}
