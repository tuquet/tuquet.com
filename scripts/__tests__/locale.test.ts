import assert from 'node:assert/strict'
import test from 'node:test'
import { resolveSiteLang } from '../../src/logics/locale.ts'

test('respects explicit query param over storage and auto signals', () => {
  assert.equal(
    resolveSiteLang({
      queryLang: 'EN',
      savedLang: 'vi',
      languages: ['vi-VN'],
      timeZone: 'Asia/Ho_Chi_Minh',
    }),
    'en',
  )
  assert.equal(
    resolveSiteLang({
      queryLang: 'vi',
      savedLang: 'en',
      languages: ['en-US'],
      timeZone: 'America/New_York',
    }),
    'vi',
  )
})

test('respects explicit saved localStorage preference for returning visitors', () => {
  assert.equal(
    resolveSiteLang({
      savedLang: 'en',
      languages: ['vi-VN', 'vi'],
      timeZone: 'Asia/Ho_Chi_Minh',
    }),
    'en',
  )
  assert.equal(
    resolveSiteLang({
      savedLang: 'vi',
      languages: ['en-US'],
      timeZone: 'America/Los_Angeles',
    }),
    'vi',
  )
})

test('detects vi for new visitors in Vietnam timezone even with English browser UI', () => {
  assert.equal(
    resolveSiteLang({
      languages: ['en-US', 'en'],
      intlLocale: 'en-US',
      timeZone: 'Asia/Ho_Chi_Minh',
    }),
    'vi',
  )
  assert.equal(
    resolveSiteLang({
      languages: ['en-GB'],
      timeZone: 'Asia/Saigon',
    }),
    'vi',
  )
})

test('detects vi via language tag or -VN region regardless of timezone', () => {
  assert.equal(
    resolveSiteLang({
      languages: ['vi-VN', 'en-US'],
      timeZone: 'America/Chicago',
    }),
    'vi',
  )
  assert.equal(
    resolveSiteLang({
      languages: ['en-US'],
      intlLocale: 'en-VN',
      timeZone: 'Asia/Singapore',
    }),
    'vi',
  )
})

test('does not misclassify UTC+7 neighbors or non-English foreign browsers in Vietnam', () => {
  assert.equal(
    resolveSiteLang({
      languages: ['en-US', 'th'],
      timeZone: 'Asia/Bangkok',
    }),
    'en',
  )
  assert.equal(
    resolveSiteLang({
      languages: ['ja-JP', 'en-US'],
      timeZone: 'Asia/Ho_Chi_Minh',
    }),
    'en',
  )
})

test('defaults safely to en when signals are empty', () => {
  assert.equal(resolveSiteLang({}), 'en')
})
