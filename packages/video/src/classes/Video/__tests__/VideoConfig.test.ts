// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { VideoConfig } from '../VideoConfig'

describe('VideoConfig', () => {
  it('returns documented defaults when constructed without options', () => {
    const config = new VideoConfig()

    expect(config.isAutoplay()).toBe(false)
    expect(config.isControls()).toBe(true)
    expect(config.isLoop()).toBe(false)
    expect(config.isMuted()).toBe(false)
    expect(config.isPlaysInline()).toBe(true)
    expect(config.getVolume()).toBe(1)
    expect(config.getPlaybackRate()).toBe(1)
    expect(config.getTimeUpdateIntervalMs()).toBe(250)
  })

  it('normalizes and clamps numeric bounds', () => {
    const config = new VideoConfig({
      volume: 1.8,
      playbackRate: 50,
      startTime: -5,
      endTime: 120,
      timeUpdateIntervalMs: 10
    })

    expect(config.getVolume()).toBe(1)
    expect(config.getPlaybackRate()).toBe(16)
    expect(config.getStartTime()).toBeUndefined()
    expect(config.getEndTime()).toBe(120)
    expect(config.getTimeUpdateIntervalMs()).toBe(50)

    config.setVolume(-2)
    config.setPlaybackRate(0.01)
    expect(config.getVolume()).toBe(0)
    expect(config.getPlaybackRate()).toBe(0.1)
  })

  it('returns defensive copies and merges partial updates cleanly', () => {
    const config = new VideoConfig({
      embed: { width: 640, attributes: { 'data-id': 'one' } },
      providerOptions: { youTube: { noCookie: true } }
    })

    const embedSnapshot = config.getEmbed()
    if (embedSnapshot?.attributes) {
      embedSnapshot.attributes['data-id'] = 'mutated'
    }

    expect(config.getEmbed()?.attributes?.['data-id']).toBe('one')

    config.update({
      muted: true,
      embed: { height: 360 }
    })

    expect(config.isMuted()).toBe(true)
    expect(config.getEmbed()).toMatchObject({ width: 640, height: 360 })

    config.reset()
    expect(config.get()).toEqual({ embed: undefined, providerOptions: undefined })
  })

  it('deep-clones nested providerOptions and merges per provider without clobbering siblings', () => {
    const config = new VideoConfig({
      providerOptions: {
        youTube: { noCookie: true, query: { rel: 0 } },
        twitch: { parent: ['app.example.com'] }
      }
    })

    const snapshot = config.getProviderOptions()
    if (snapshot?.youTube?.query) {
      snapshot.youTube.query.rel = 1
    }
    snapshot?.twitch?.parent?.push('mutated.example.com')

    expect(config.getProviderOptions()?.youTube?.query?.rel).toBe(0)
    expect(config.getProviderOptions()?.twitch?.parent).toEqual(['app.example.com'])

    config.setProviderOptions({
      youTube: { modestBranding: true }
    })

    expect(config.getProviderOptions()?.youTube).toEqual({
      noCookie: true,
      modestBranding: true,
      query: { rel: 0 }
    })
    expect(config.getProviderOptions()?.twitch?.parent).toEqual(['app.example.com'])
  })
})
