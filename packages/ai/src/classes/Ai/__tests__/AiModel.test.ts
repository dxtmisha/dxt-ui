import { afterEach, describe, expect, it, vi } from 'vitest'
import { AiConfig } from '../AiConfig'
import { AiLogger } from '../AiLogger'
import { AiModel } from '../AiModel'
import { AiProviders } from '../AiProviders'
import type { AiProviderWrapper } from '../../../types/aiTypes'

describe('AiModel', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.restoreAllMocks()
  })

  it('lazily initializes via AiProviders, switches model via factory, and resets on invalidate(true)', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {})

    const modelA = { modelId: 'grok-3' } as never
    const modelB = { modelId: 'grok-4' } as never
    const providerFactory = vi.fn((id: string) => (id === 'grok-4' ? modelB : modelA))
    const wrapper = vi.fn<AiProviderWrapper>().mockResolvedValue(providerFactory)
    AiProviders.add('xai', wrapper)

    const config = new AiConfig(
      { provider: 'xai', key: 'key-1', model: 'grok-3' },
      resetClient => aiModel.invalidate(resetClient)
    )
    const aiModel = new AiModel(config, new AiLogger(config))

    expect(aiModel.get()).toBeUndefined()
    expect(await aiModel.ensure()).toBe(modelA)
    expect(aiModel.get()).toBe(modelA)
    expect(wrapper).toHaveBeenCalledTimes(1)

    // Switching model reuses cached factory
    config.setModel('grok-4')
    expect(aiModel.get()).toBe(modelB)
    expect(wrapper).toHaveBeenCalledTimes(1)

    // Switching key resets cached factory and model
    config.setKey('key-2')
    expect(aiModel.get()).toBeUndefined()
    expect(await aiModel.ensure()).toBe(modelB)
    expect(wrapper).toHaveBeenCalledTimes(2)
  })
})
