import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('initCmsTranslate', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('registers default lazy dictionaries and base English dictionary', async () => {
    const { Translate } = await import('@dxtmisha/functional-basic')
    const { initCmsTranslate } = await import('../initCmsTranslate')

    const addSyncByFileSpy = vi.spyOn(Translate, 'addSyncByFile')
    const addSyncByLocationSpy = vi.spyOn(Translate, 'addSyncByLocation')

    initCmsTranslate()

    expect(addSyncByFileSpy).toHaveBeenCalledTimes(1)
    expect(addSyncByLocationSpy).toHaveBeenCalledTimes(1)
  })

  it('registers optional custom file loaders and location dictionaries after defaults', async () => {
    const { Translate } = await import('@dxtmisha/functional-basic')
    const { initCmsTranslate } = await import('../initCmsTranslate')

    const addSyncByFileSpy = vi.spyOn(Translate, 'addSyncByFile')
    const addSyncByLocationSpy = vi.spyOn(Translate, 'addSyncByLocation')
    const customFiles = {
      en: async () => ({ 'custom-key': 'Custom value' })
    }
    const customLocations = {
      en: { 'custom-sync-key': 'Custom sync value' }
    }

    initCmsTranslate(customFiles, customLocations)

    expect(addSyncByFileSpy).toHaveBeenCalledTimes(2)
    expect(addSyncByFileSpy).toHaveBeenLastCalledWith(customFiles)
    expect(addSyncByLocationSpy).toHaveBeenCalledTimes(2)
    expect(addSyncByLocationSpy).toHaveBeenLastCalledWith(customLocations)
  })
})
