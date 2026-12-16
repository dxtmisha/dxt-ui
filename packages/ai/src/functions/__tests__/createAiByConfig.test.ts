import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiSingle } from '../../classes/AiSingle'
import { AiProviders } from '../../classes/Ai/AiProviders'
import { createAiByConfig } from '../createAiByConfig'

const {
  getAiTypeMock,
  getAiKeyMock,
  getAiModelMock,
  getAiConfigMock
} = vi.hoisted(() => ({
  getAiTypeMock: vi.fn((): unknown => 'gemini'),
  getAiKeyMock: vi.fn((): unknown => 'config-api-key'),
  getAiModelMock: vi.fn((): unknown => 'gemini-2.5-flash'),
  getAiConfigMock: vi.fn((): unknown => ({ temperature: 0.3 }))
}))

vi.mock('@dxtmisha/config', () => ({
  PropertiesConfig: {
    getAiType: getAiTypeMock,
    getAiKey: getAiKeyMock,
    getAiModel: getAiModelMock,
    getAiConfig: getAiConfigMock
  }
}))

describe('createAiByConfig', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (PropertiesConfig resolution and types)', () => {
    it('initializes Ai synchronously from PropertiesConfig without registering providers in AiProviders', () => {
      const ai = createAiByConfig()
      expectTypeOf(ai).toEqualTypeOf<AiSingle>()

      expect(ai).toBeInstanceOf(AiSingle)
      expect(ai.getConfig().getProvider()).toBe('gemini')
      expect(ai.getConfig().getKey()).toBe('config-api-key')
      expect(ai.getConfig().getModel()).toBe('gemini-2.5-flash')
      expect(ai.getConfig().getOptions()).toEqual({ temperature: 0.3 })
      expect(AiProviders.has('gemini')).toBe(false)
    })

    it('trims surrounding whitespace from provider, key, and model while preserving falsy numeric options', () => {
      getAiTypeMock.mockReturnValueOnce('  openai  ')
      getAiKeyMock.mockReturnValueOnce('  sk-test-key \t ')
      getAiModelMock.mockReturnValueOnce('\n gpt-4.1-mini ')
      getAiConfigMock.mockReturnValueOnce({ temperature: 0, seed: 0, topP: 1 })

      const ai = createAiByConfig()

      expect(ai.getConfig().getProvider()).toBe('openai')
      expect(ai.getConfig().getKey()).toBe('sk-test-key')
      expect(ai.getConfig().getModel()).toBe('gpt-4.1-mini')
      expect(ai.getConfig().getOptions()).toEqual({ temperature: 0, seed: 0, topP: 1 })
    })
  })

  describe('Boundary values, empty/whitespace, and malformed config resilience', () => {
    it('omits provider, key, model, and options when PropertiesConfig returns empty or whitespace-only values', () => {
      getAiTypeMock.mockReturnValueOnce('   ')
      getAiKeyMock.mockReturnValueOnce(' \t\n ')
      getAiModelMock.mockReturnValueOnce('')
      getAiConfigMock.mockReturnValueOnce({})

      const ai = createAiByConfig()

      expect(ai.getConfig().getProvider()).toBeUndefined()
      expect(ai.getConfig().getKey()).toBeUndefined()
      expect(ai.getConfig().getModel()).toBeUndefined()
      expect(ai.getConfig().getOptions()).toEqual({})
    })

    it.each([
      ['null', null],
      ['undefined', undefined],
      ['empty array', []],
      ['non-empty array', ['temperature']],
      ['string', 'invalid-config'],
      ['number', 42],
      ['boolean', true]
    ])('ignores non-plain-object aiConfig value (%s) without throwing or corrupting options', (_label, invalidConfig) => {
      getAiConfigMock.mockReturnValueOnce(invalidConfig)

      const ai = createAiByConfig()

      expect(ai.getConfig().getOptions()).toEqual({})
    })

    it.each([
      ['null', null],
      ['undefined', undefined],
      ['number', 123],
      ['boolean', false],
      ['object', { value: 'gemini' }]
    ])('handles non-string aiType, aiKey, and aiModel (%s) safely without throwing', (_label, invalidString) => {
      getAiTypeMock.mockReturnValueOnce(invalidString)
      getAiKeyMock.mockReturnValueOnce(invalidString)
      getAiModelMock.mockReturnValueOnce(invalidString)

      const ai = createAiByConfig()

      expect(ai.getConfig().getProvider()).toBeUndefined()
      expect(ai.getConfig().getKey()).toBeUndefined()
      expect(ai.getConfig().getModel()).toBeUndefined()
    })
  })

  describe('Immutability and instance isolation', () => {
    it('does not mutate the source aiConfig object returned by PropertiesConfig', () => {
      const sourceConfig = { temperature: 0.4, maxOutputTokens: 256 }
      const snapshot = { ...sourceConfig }
      getAiConfigMock.mockReturnValueOnce(sourceConfig)

      const ai = createAiByConfig()
      ai.getConfig().setOptions({ temperature: 0.9 })

      expect(sourceConfig).toEqual(snapshot)
      expect(ai.getConfig().getOptions()).toEqual({ temperature: 0.9 })
    })

    it('isolates independent instances across repeated calls', () => {
      getAiTypeMock.mockReturnValueOnce('gemini').mockReturnValueOnce('claude-cli')
      getAiModelMock.mockReturnValueOnce('gemini-2.5-pro').mockReturnValueOnce('claude-sonnet-4-5')

      const first = createAiByConfig()
      const second = createAiByConfig()

      expect(first).not.toBe(second)
      expect(first.getConfig().getProvider()).toBe('gemini')
      expect(first.getConfig().getModel()).toBe('gemini-2.5-pro')
      expect(second.getConfig().getProvider()).toBe('claude-cli')
      expect(second.getConfig().getModel()).toBe('claude-sonnet-4-5')
    })
  })
})
