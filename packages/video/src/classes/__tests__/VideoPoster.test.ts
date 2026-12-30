// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { registerVideoProviders, Video } from '../../library'

beforeAll(() => {
  registerVideoProviders()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('Video poster resolution', () => {
  it('resolves deterministic thumbnail URLs for supported hosting providers', () => {
    expect(new Video('https://www.youtube.com/watch?v=aqz-KE-bpKQ').getPosterUrl())
      .toBe('https://i.ytimg.com/vi/aqz-KE-bpKQ/hqdefault.jpg')

    expect(new Video('https://www.dailymotion.com/video/x84sh87').getPosterUrl())
      .toBe('https://www.dailymotion.com/thumbnail/video/x84sh87')

    expect(new Video('https://customer-demo.cloudflarestream.com/0123456789abcdef0123456789abcdef/iframe').getPosterUrl())
      .toBe('https://customer-demo.cloudflarestream.com/0123456789abcdef0123456789abcdef/thumbnails/thumbnail.jpg')

    expect(new Video('https://rutube.ru/video/0123456789abcdef0123456789abcdef/').getPosterUrl())
      .toBe('https://rutube.ru/api/video/0123456789abcdef0123456789abcdef/thumbnail/?redirect=1')

    expect(new Video('https://www.loom.com/share/0123456789abcdef0123456789abcdef').getPosterUrl())
      .toBe('https://cdn.loom.com/sessions/thumbnails/0123456789abcdef0123456789abcdef-00001.jpg')
  })

  it('prefers explicit options.poster over provider thumbnail URL', () => {
    const video = new Video('https://www.youtube.com/watch?v=aqz-KE-bpKQ', undefined, {
      poster: 'https://cdn.example.com/custom-cover.jpg'
    })

    expect(video.getPosterUrl()).toBe('https://cdn.example.com/custom-cover.jpg')
  })

  it('fetches oEmbed thumbnail URL for Vimeo and handles network errors gracefully', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({ thumbnail_url: 'https://i.vimeocdn.com/video/76979871.jpg' })
    } as Response)

    const video = new Video('https://vimeo.com/76979871')
    expect(video.getPosterUrl()).toBeUndefined()
    await expect(video.fetchPosterUrl()).resolves.toBe('https://i.vimeocdn.com/video/76979871.jpg')
    expect(fetchSpy).toHaveBeenCalledTimes(1)

    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network error'))
    await expect(video.fetchPosterUrl()).resolves.toBeUndefined()
  })
})
