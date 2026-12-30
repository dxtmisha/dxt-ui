// @vitest-environment node
import { afterEach, describe, expect, it } from 'vitest'
import { registerVideoProviders } from '../../../functions/videoProviderList'
import { VideoProviders } from '../VideoProviders'

describe('VideoProviders', () => {
  afterEach(() => {
    VideoProviders.reset()
  })

  it('registers all 21 providers and filters accurately by region', () => {
    registerVideoProviders()

    expect(VideoProviders.getNames()).toHaveLength(21)
    expect(VideoProviders.has('youtube')).toBe(true)
    expect(VideoProviders.has('direct')).toBe(true)

    const russiaNames = VideoProviders.getByRegion('russia').map(item => item.name)
    expect(russiaNames).toEqual(expect.arrayContaining(['vk', 'rutube', 'kinescope', 'ok', 'dzen', 'direct']))

    const chinaNames = VideoProviders.getByRegion('china').map(item => item.name)
    expect(chinaNames).toEqual(expect.arrayContaining(['bilibili', 'youku', 'tencent', 'douyin', 'iqiyi', 'direct']))

    const vietnamNames = VideoProviders.getByRegion('vietnam').map(item => item.name)
    expect(vietnamNames).toEqual(expect.arrayContaining(['youtube', 'tiktok', 'facebook', 'iqiyi', 'vimeo', 'dailymotion', 'direct']))
  })

  it('prefers hosting providers over direct fallback during detection', () => {
    registerVideoProviders()

    expect(VideoProviders.detect('https://www.youtube.com/watch?v=dQw4w9WgXcQ')?.name).toBe('youtube')
    expect(VideoProviders.detect('https://cdn.example.com/movie.mp4')?.name).toBe('direct')
    expect(VideoProviders.detect('https://unknown.example.com/page')).toBeUndefined()

    const explicit = VideoProviders.create('https://cdn.example.com/signed-stream?token=abc', undefined, {
      provider: 'direct'
    })
    expect(explicit?.getProviderName()).toBe('direct')
    expect(explicit?.isValid()).toBe(true)
  })
})
