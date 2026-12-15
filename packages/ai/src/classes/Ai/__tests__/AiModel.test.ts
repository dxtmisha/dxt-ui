import type { LanguageModel } from 'ai'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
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

  describe('Standard functional requirements (Lazy init, switching, and invalidation)', () => {
    it('lazily initializes via AiProviders, switches model via factory, and resets on invalidate(true)', async () => {
      const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {})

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
      expect(logSpy).toHaveBeenCalledWith('[Ai] Initialized AI client with model: grok-3')

      // Subsequent ensure() returns cached instance without re-initializing
      expect(await aiModel.ensure()).toBe(modelA)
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

    it('supports provider wrappers that return a concrete LanguageModel directly', async () => {
      const directModel = { modelId: 'direct-model' } as never
      AiProviders.add('direct', () => directModel)

      const config = new AiConfig({ provider: 'direct', logger: false })
      const aiModel = new AiModel(config, new AiLogger(config))

      expect(await aiModel.ensure()).toBe(directModel)
      expect(aiModel.get()).toBe(directModel)

      // Model update without factory leaves direct model intact until provider is cleared
      aiModel.invalidate(false)
      expect(aiModel.get()).toBe(directModel)
    })

    it('returns undefined when provider is missing or unregistered and exposes exact types', async () => {
      const config = new AiConfig({ provider: 'unknown', logger: false })
      const aiModel = new AiModel(config, new AiLogger(config))

      expectTypeOf(aiModel.get()).toEqualTypeOf<LanguageModel | undefined>()
      expectTypeOf(aiModel.ensure()).toEqualTypeOf<Promise<LanguageModel | undefined>>()
      expect(await aiModel.ensure()).toBeUndefined()
      expect(aiModel.get()).toBeUndefined()
    })
  })

  describe('Concurrency and stale initialization protection', () => {
    it('discards stale async initialization results when invalidate(true) occurs in flight', async () => {
      let resolveOld!: (value: LanguageModel) => void
      const staleModel = { modelId: 'stale' } as never
      const freshModel = { modelId: 'fresh' } as never

      AiProviders.add('slow', () => new Promise<LanguageModel>((resolve) => {
        resolveOld = resolve
      }))
      AiProviders.add('fast', () => freshModel)

      const config = new AiConfig(
        { provider: 'slow', logger: false },
        resetClient => aiModel.invalidate(resetClient)
      )
      const aiModel = new AiModel(config, new AiLogger(config))

      const pendingSlow = aiModel.ensure()

      // Switch provider before slow wrapper resolves -> triggers invalidate(true)
      config.setProvider('fast')
      expect(await aiModel.ensure()).toBe(freshModel)

      // Now stale promise resolves -> must NOT overwrite freshModel
      resolveOld(staleModel)
      await pendingSlow

      expect(aiModel.get()).toBe(freshModel)
    })

    it('deduplicates concurrent ensure() calls and applies setModel() changes made during in-flight init', async () => {
      const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {})
      let resolveFactory!: (factory: (id: string) => LanguageModel) => void

      const factory = vi.fn((id: string) => ({ modelId: id || 'default-cli-model' } as never))
      const wrapper = vi.fn<AiProviderWrapper>(() => new Promise((resolve) => {
        resolveFactory = resolve
      }))
      AiProviders.add('async-provider', wrapper)

      const config = new AiConfig(
        { provider: 'async-provider', model: 'initial-model' },
        resetClient => aiModel.invalidate(resetClient)
      )
      const aiModel = new AiModel(config, new AiLogger(config))

      const callA = aiModel.ensure()
      const callB = aiModel.ensure()

      // Switch model while wrapper is still resolving
      config.setModel('updated-in-flight')

      resolveFactory(factory)
      const [resultA, resultB] = await Promise.all([callA, callB])

      expect(resultA).toBe(resultB)
      expect(resultA).toEqual({ modelId: 'updated-in-flight' })
      expect(wrapper).toHaveBeenCalledTimes(1)
      expect(factory).toHaveBeenCalledTimes(1)
      expect(factory).toHaveBeenCalledWith('updated-in-flight')
      expect(logSpy).toHaveBeenCalledTimes(1)
      expect(logSpy).toHaveBeenCalledWith('[Ai] Initialized AI client with model: updated-in-flight')

      // Clearing model via setModel() re-invokes cached factory with empty string
      config.setModel()
      expect(aiModel.get()).toEqual({ modelId: 'default-cli-model' })
      expect(factory).toHaveBeenLastCalledWith('')
    })
  })
})
