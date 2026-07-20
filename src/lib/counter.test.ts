import { describe, expect, it } from 'vitest'
import {
  byteCounts,
  charTypeBreakdown,
  computeStats,
  countCodePoints,
  countLines,
  countWithoutNewlines,
  countWithoutWhitespace,
  countWords,
  formatDuration,
  manuscriptPages,
  snsRemaining,
} from './counter'

describe('countCodePoints', () => {
  it('returns 0 for empty string', () => {
    expect(countCodePoints('')).toBe(0)
  })
  it('counts ASCII', () => {
    expect(countCodePoints('hello')).toBe(5)
  })
  it('counts kanji as single code points', () => {
    expect(countCodePoints('こんにちは')).toBe(5)
    expect(countCodePoints('日本語テスト')).toBe(6)
  })
  it('counts surrogate-pair emoji as 1', () => {
    expect(countCodePoints('😀')).toBe(1)
    expect(countCodePoints('👨‍👩‍👧')).toBe(5)
  })
})

describe('countWithoutNewlines / countWithoutWhitespace', () => {
  it('strips newlines only', () => {
    expect(countWithoutNewlines('a\nb\r\nc')).toBe(3)
  })
  it('strips all whitespace including full-width space', () => {
    expect(countWithoutWhitespace('a b\tc\n d')).toBe(4)
    expect(countWithoutWhitespace('あ　い　う')).toBe(3)
  })
})

describe('countLines', () => {
  it('returns 0 for empty string', () => {
    expect(countLines('')).toBe(0)
  })
  it('counts single line', () => {
    expect(countLines('abc')).toBe(1)
  })
  it('handles LF / CRLF / CR uniformly', () => {
    expect(countLines('a\nb\nc')).toBe(3)
    expect(countLines('a\r\nb\r\nc')).toBe(3)
    expect(countLines('a\rb\rc')).toBe(3)
  })
  it('counts trailing newline as extra empty line', () => {
    expect(countLines('a\n')).toBe(2)
  })
})

describe('countWords', () => {
  it('returns 0 for empty / whitespace only', () => {
    expect(countWords('')).toBe(0)
    expect(countWords('   \n\t ')).toBe(0)
  })
  it('counts English words', () => {
    expect(countWords('hello world')).toBe(2)
    expect(countWords('  hello,  world!  ')).toBe(2)
  })
  it('does not count Japanese as words', () => {
    expect(countWords('こんにちは')).toBe(0)
  })
  it('treats hyphens and apostrophes as word chars', () => {
    expect(countWords("it's a well-known fact")).toBe(4)
  })
})

describe('byteCounts', () => {
  it('utf8: ASCII 1 byte / kanji 3 bytes', () => {
    expect(byteCounts('abc').utf8).toBe(3)
    expect(byteCounts('あ').utf8).toBe(3)
    expect(byteCounts('日本').utf8).toBe(6)
  })
  it('utf16: 2 bytes per code unit', () => {
    expect(byteCounts('abc').utf16).toBe(6)
    expect(byteCounts('あ').utf16).toBe(2)
    expect(byteCounts('😀').utf16).toBe(4)
  })
  it('shiftJis: ASCII 1 / half-kana 1 / kanji 2 / emoji 4', () => {
    expect(byteCounts('abc').shiftJis).toBe(3)
    expect(byteCounts('ｱｲｳ').shiftJis).toBe(3)
    expect(byteCounts('日本').shiftJis).toBe(4)
    expect(byteCounts('😀').shiftJis).toBe(4)
  })
})

describe('charTypeBreakdown', () => {
  it('classifies mixed text', () => {
    const b = charTypeBreakdown('あア漢AZ09！ ｱ　\n')
    expect(b.hiragana).toBe(1)
    expect(b.katakana).toBe(1)
    expect(b.kanji).toBe(1)
    expect(b.alphabet).toBe(2)
    expect(b.digit).toBe(2)
    expect(b.halfKana).toBe(1)
    expect(b.space).toBe(2)
    expect(b.newline).toBe(1)
    expect(b.symbol).toBeGreaterThanOrEqual(1)
  })
})

describe('manuscriptPages', () => {
  it('divides by 400 by default (whole pages OK)', () => {
    expect(manuscriptPages('a'.repeat(400))).toBe(1)
    expect(manuscriptPages('a'.repeat(600))).toBe(1.5)
  })
  it('returns 0 for empty', () => {
    expect(manuscriptPages('')).toBe(0)
  })
})

describe('snsRemaining', () => {
  it('twitter default is 140', () => {
    expect(snsRemaining('').twitter).toBe(140)
    expect(snsRemaining('abc').twitter).toBe(137)
    expect(snsRemaining('a'.repeat(150)).twitter).toBe(-10)
  })
})

describe('formatDuration', () => {
  it('formats seconds / minutes / hours', () => {
    expect(formatDuration(0)).toBe('0 秒')
    expect(formatDuration(45)).toBe('45 秒')
    expect(formatDuration(90)).toBe('1 分 30 秒')
    expect(formatDuration(3665)).toBe('1 時間 1 分 5 秒')
  })
})

describe('computeStats integration', () => {
  it('populates all fields', () => {
    const s = computeStats('Hello 世界\nこんにちは')
    expect(s.total).toBeGreaterThan(0)
    expect(s.lines).toBe(2)
    expect(s.words).toBe(1)
    expect(s.bytes.utf8).toBeGreaterThan(0)
    expect(s.sns.twitter).toBeLessThan(140)
  })
})
