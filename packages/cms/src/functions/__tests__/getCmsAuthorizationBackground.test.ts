import { beforeEach, describe, expect, it } from 'vitest'
import { Geo, ServerStorage } from '@dxtmisha/functional-basic'

import {
  getCmsAuthorizationBackground,
  getCmsLandscapeBiome,
  getCmsLandscapeKey
} from '../getCmsAuthorizationBackground'

describe('getCmsAuthorizationBackground', () => {
  beforeEach(() => {
    ServerStorage.reset()
    const context: Record<string, unknown> = {}
    ServerStorage.init(() => context)
  })

  it('resolves distinct biomes for different regions and climates', () => {
    expect(getCmsLandscapeBiome('asia', 'tropical')).toBe('asia-tropical')
    expect(getCmsLandscapeBiome('asia', 'subtropical')).toBe('asia-temperate')
    expect(getCmsLandscapeBiome('europe', 'temperate')).toBe('europe-temperate')
    expect(getCmsLandscapeBiome('europe', 'subtropical')).toBe('europe-mediterranean')
    expect(getCmsLandscapeBiome('europe', 'polar')).toBe('polar')
    expect(getCmsLandscapeBiome('middle-east', 'arid')).toBe('middle-east-arid')
    expect(getCmsLandscapeBiome('africa', 'tropical')).toBe('africa-savanna')
    expect(getCmsLandscapeBiome('north-america', 'temperate')).toBe('north-america')
    expect(getCmsLandscapeBiome('south-america', 'equatorial')).toBe('south-america')
    expect(getCmsLandscapeBiome('oceania', 'subtropical')).toBe('oceania')
  })

  it('builds seasonal landscape keys respecting hemisphere inversion', () => {
    const january = new Date(2026, 0, 15)
    const october = new Date(2026, 9, 15)

    Geo.set('vi-VN')
    expect(getCmsLandscapeKey(january)).toBe('asia-tropical-winter')
    expect(getCmsLandscapeKey(october)).toBe('asia-tropical-autumn')

    Geo.set('en-AU')
    expect(getCmsLandscapeKey(january)).toBe('oceania-summer')
    expect(getCmsLandscapeKey(october)).toBe('oceania-spring')

    Geo.set('de-DE')
    expect(getCmsLandscapeKey(october)).toBe('europe-temperate-autumn')
  })

  it('lazily loads a valid SVG background string for the active Geo and date', async () => {
    Geo.set('vi-VN')
    const url = await getCmsAuthorizationBackground(new Date(2026, 6, 15))

    expect(typeof url).toBe('string')
    expect(url.length).toBeGreaterThan(0)
  })
})
