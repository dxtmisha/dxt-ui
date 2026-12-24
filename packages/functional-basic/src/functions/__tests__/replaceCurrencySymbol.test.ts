import { describe, expect, it } from 'vitest'
import { replaceCurrencySymbol } from '../replaceCurrencySymbol'

describe('replaceCurrencySymbol', () => {
  it('should return empty string for empty or undefined inputs', () => {
    expect(replaceCurrencySymbol()).toBe('')
    expect(replaceCurrencySymbol('')).toBe('')
    expect(replaceCurrencySymbol(undefined, 'ja-JP')).toBe('')
  })

  it('should normalize WebKit Japanese halfwidth Yen to canonical fullwidth Yen only in Japanese locales', () => {
    expect(replaceCurrencySymbol('\u00A51,500', 'ja-JP')).toBe('\uFFE51,500')
    expect(replaceCurrencySymbol('\u00A5', 'ja')).toBe('\uFFE5')
    expect(replaceCurrencySymbol('\uFFE51,500', 'ja-JP')).toBe('\uFFE51,500')

    // Preserves halfwidth U+00A5 in Chinese, English, and unspecified locales
    expect(replaceCurrencySymbol('\u00A51,500.00', 'zh-CN')).toBe('\u00A51,500.00')
    expect(replaceCurrencySymbol('\u00A51,500', 'en-US')).toBe('\u00A51,500')
    expect(replaceCurrencySymbol('\u00A51,500')).toBe('\u00A51,500')
  })

  it('should normalize WebKit U+20C1 Saudi Riyal sign according to Arabic vs non-Arabic locale', () => {
    expect(replaceCurrencySymbol('\u200F\u0661\u066C\u0665\u0660\u0660\u066B\u0660\u0660\u00A0\u20C1', 'ar-SA'))
      .toBe('\u200F\u0661\u066C\u0665\u0660\u0660\u066B\u0660\u0660\u00A0\u0631.\u0633.')
    expect(replaceCurrencySymbol('\u20C1', 'ar-EG')).toBe('\u0631.\u0633.')
    expect(replaceCurrencySymbol('\u20C1', 'ar')).toBe('\u0631.\u0633.')

    expect(replaceCurrencySymbol('\u20C1\u00A01,500.00', 'en-US')).toBe('SAR\u00A01,500.00')
    expect(replaceCurrencySymbol('1\u00A0500,00\u00A0\u20C1', 'ru-RU')).toBe('1\u00A0500,00\u00A0SAR')
    expect(replaceCurrencySymbol('\u20C1')).toBe('SAR')
  })

  it('should normalize Chromium Ukrainian Hryvnia and CIS currency variants cleanly without breaking Russian TMT', () => {
    expect(replaceCurrencySymbol('1\u00A0500,00\u00A0\u0433\u0440\u043D.', 'ru-RU')).toBe('1\u00A0500,00\u00A0\u20B4')
    expect(replaceCurrencySymbol('1\u00A0500,00\u00A0\u0433\u0440\u043D', 'uk-UA')).toBe('1\u00A0500,00\u00A0\u20B4')
    expect(replaceCurrencySymbol('1\u00A0500,00\u00A0\u0433\u0440\u043D.', 'kk-KZ')).toBe('1\u00A0500,00\u00A0UAH')

    expect(replaceCurrencySymbol('1\u00A0500,00\u00A0\u0422\u041C\u0422', 'ru-RU')).toBe('1\u00A0500,00\u00A0\u0422\u041C\u0422')
    expect(replaceCurrencySymbol('1\u00A0500,00\u00A0\u0422\u041C\u0422', 'kk-KZ')).toBe('1\u00A0500,00\u00A0TMT')
    expect(replaceCurrencySymbol('\u0422\u041C\u0422 100, \u0422\u041C\u0422 200', 'kk-KZ')).toBe('TMT 100, TMT 200')
    expect(replaceCurrencySymbol('\u0410\u0422\u041C\u0422-\u0421\u0422\u041C\u0422', 'en-US')).toBe('\u0410\u0422\u041C\u0422-\u0421\u0422\u041C\u0422')
    expect(replaceCurrencySymbol('CN\u00A51,500', 'ja-JP')).toBe('CN\u00A51,500')
    expect(replaceCurrencySymbol('\u00A5100 - \u00A5200', 'ja-JP')).toBe('\uFFE5100 - \uFFE5200')
    expect(replaceCurrencySymbol('\u0430\u0433\u0440\u043D.', 'ru-RU')).toBe('\u0430\u0433\u0440\u043D.')
    expect(replaceCurrencySymbol('foo\u0783.bar', 'dv-MV')).toBe('foo\u0783.bar')
  })

  it('should normalize Maldivian Rufiyaa, tl-PH PHP, and Caribbean Guilder XCG respecting token boundaries', () => {
    expect(replaceCurrencySymbol('\u0783.\u00A01,500.00', 'dv-MV')).toBe('MVR\u00A01,500.00')
    expect(replaceCurrencySymbol('PHP\u00A01,500.00', 'tl-PH')).toBe('\u20B1\u00A01,500.00')
    expect(replaceCurrencySymbol('PHP\u00A01,500.00', 'en-US')).toBe('PHP\u00A01,500.00')

    expect(replaceCurrencySymbol('XCG\u00A01,500.00', 'en-US')).toBe('Cg.\u00A01,500.00')
    expect(replaceCurrencySymbol('1\u00A0500,00\u00A0XCG', 'ru-RU')).toBe('1\u00A0500,00\u00A0Cg')
    expect(replaceCurrencySymbol('1\u00A0500,00\u00A0XCG', 'it-IT')).toBe('1\u00A0500,00\u00A0Cf')
    expect(replaceCurrencySymbol('1\u00A0500,00\u00A0XCG', 'pl-PL')).toBe('1\u00A0500,00\u00A0XCG')
    expect(replaceCurrencySymbol('Cg.\u00A01,500.00', 'tl-PH')).toBe('Cg.\u00A01,500.00')
    expect(replaceCurrencySymbol('Cg\u00A01,500.00', 'tl-PH')).toBe('Cg.\u00A01,500.00')
    expect(replaceCurrencySymbol('Cognac', 'tl-PH')).toBe('Cognac')
    expect(replaceCurrencySymbol('PHPMyAdmin', 'tl-PH')).toBe('PHPMyAdmin')
    expect(replaceCurrencySymbol('\u00A51,500', 'ja_JP')).toBe('\uFFE51,500')
    expect(replaceCurrencySymbol('PHP\u00A01,500', 'TL_ph')).toBe('\u20B1\u00A01,500')
  })

  it('should normalize Chromium older ICU native symbols and remain idempotent', () => {
    expect(replaceCurrencySymbol('1\u00A0500,00\u00A0BYN', 'be-BY')).toBe('1\u00A0500,00\u00A0Br')
    expect(replaceCurrencySymbol('1\u00A0500,00\u00A0KZT', 'kk-KZ')).toBe('1\u00A0500,00\u00A0\u20B8')
    expect(replaceCurrencySymbol('1\u00A0500,00\u00A0GEL', 'ka-GE')).toBe('1\u00A0500,00\u00A0\u20BE')
    expect(replaceCurrencySymbol('AMD\u00A01,500.00', 'hy-AM')).toBe('\u058F\u00A01,500.00')
    expect(replaceCurrencySymbol('1\u00A0500,00\u00A0AZN', 'az-AZ')).toBe('1\u00A0500,00\u00A0\u20BC')
    expect(replaceCurrencySymbol('1\u00A0500,00\u00A0UZS', 'uz-UZ')).toBe('1\u00A0500,00\u00A0so\u02BBm')
    expect(replaceCurrencySymbol('ZWG\u00A01,500.00', 'nl-NL')).toBe('ZiG\u00A01,500.00')

    // Idempotent check
    const once = replaceCurrencySymbol('\u00A51,500', 'ja-JP')
    expect(replaceCurrencySymbol(once, 'ja-JP')).toBe(once)
  })
})
