import { afterEach, describe, expect, it, vi } from 'vitest'
import { AiProviders, AiSingle } from '@dxtmisha/ai'
import { PropertiesConfig } from '@dxtmisha/config'
import { useAi } from '../useAi'

describe('useAi', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it.each([
    'antigravity-cli',
    'claude',
    'claude-agent',
    'claude-cli',
    'deepseek',
    'gemini',
    'gemini-cli',
    'openai',
    'zai'
  ])('registers provider and instantiates AiSingle when config type is %s', (type) => {
    vi.spyOn(PropertiesConfig, 'getAiType').mockReturnValue(type as any)
    vi.spyOn(PropertiesConfig, 'getAiKey').mockReturnValue('test-key')
    vi.spyOn(PropertiesConfig, 'getAiModel').mockReturnValue('test-model')
    vi.spyOn(PropertiesConfig, 'getAiConfig').mockReturnValue({})

    const ai = useAi()

    expect(ai).toBeInstanceOf(AiSingle)
    expect(AiProviders.has(type)).toBe(true)
    expect(ai?.getConfig().getProvider()).toBe(type)
  })

  it('returns undefined when config type is unrecognized or empty', () => {
    vi.spyOn(PropertiesConfig, 'getAiType').mockReturnValue(undefined as any)
    expect(useAi()).toBeUndefined()

    vi.spyOn(PropertiesConfig, 'getAiType').mockReturnValue('unknown' as any)
    expect(useAi()).toBeUndefined()
  })
})
