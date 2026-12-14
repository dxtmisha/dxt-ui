import { describe, expect, expectTypeOf, it } from 'vitest'
import { toAiProviderSettings } from '../toAiProviderSettings'
import type { AiProviderSettings } from '../../types/aiTypes'

describe('toAiProviderSettings', () => {
  describe('Standard functional requirements (Happy path and types)', () => {
    it('extracts apiKey, baseURL, and headers from AiConfigOptions', () => {
      const settings = toAiProviderSettings({
        provider: 'openai',
        key: 'sk-test-123',
        model: 'gpt-4o',
        baseURL: 'https://api.example.com/v1',
        headers: { 'x-tenant': 'acme', 'Authorization': 'Bearer custom' }
      })

      expectTypeOf(settings).toEqualTypeOf<AiProviderSettings>()
      expect(settings).toEqual({
        apiKey: 'sk-test-123',
        baseURL: 'https://api.example.com/v1',
        headers: { 'x-tenant': 'acme', 'Authorization': 'Bearer custom' }
      })
    })

    it('returns an empty object when options are omitted or empty', () => {
      expect(toAiProviderSettings()).toEqual({})
      expect(toAiProviderSettings({})).toEqual({})
    })
  })

  describe('Boundary values and immutability', () => {
    it('omits empty-string key/baseURL and preserves partial configurations', () => {
      expect(toAiProviderSettings({ key: '', baseURL: '' })).toEqual({})
      expect(toAiProviderSettings({ key: 'only-key' })).toEqual({ apiKey: 'only-key' })
      expect(toAiProviderSettings({ baseURL: 'https://proxy.local' })).toEqual({ baseURL: 'https://proxy.local' })
    })

    it('clones headers defensively so mutations do not affect caller input', () => {
      const sourceHeaders: Record<string, string> = { 'x-locale': 'vi-VN' }
      const settings = toAiProviderSettings({ headers: sourceHeaders })

      sourceHeaders['x-locale'] = 'mutated'
      expect(settings.headers).toEqual({ 'x-locale': 'vi-VN' })

      if (settings.headers) {
        settings.headers['x-extra'] = '1'
      }
      expect(sourceHeaders['x-extra']).toBeUndefined()
    })
  })
})
