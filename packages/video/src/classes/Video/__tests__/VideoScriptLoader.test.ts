// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { VideoScriptLoader } from '../VideoScriptLoader'

describe('VideoScriptLoader', () => {
  afterEach(() => {
    VideoScriptLoader.reset()
    document.head.innerHTML = ''
  })

  it('tracks isLoaded() only after load resolves and deduplicates concurrent loads', async () => {
    const url = 'https://cdn.example.com/video-sdk.js'
    const first = VideoScriptLoader.load(url)
    const second = VideoScriptLoader.load(url)

    expect(first).toBe(second)
    expect(VideoScriptLoader.isLoaded(url)).toBe(false)

    const script = document.head.querySelector('script') as HTMLScriptElement
    expect(script).not.toBeNull()
    script.dispatchEvent(new Event('load'))

    await Promise.all([first, second])
    expect(VideoScriptLoader.isLoaded(url)).toBe(true)

    // Subsequent call resolves immediately without duplicating tag
    await VideoScriptLoader.load(url)
    expect(document.head.querySelectorAll('script')).toHaveLength(1)
  })

  it('removes failed script tag and allows clean retry, and safely handles URLs with quotes', async () => {
    const url = 'https://cdn.example.com/broken.js?param="quoted"'
    const firstAttempt = VideoScriptLoader.load(url)
    const firstScript = document.head.querySelector('script') as HTMLScriptElement

    firstScript.dispatchEvent(new Event('error'))
    await expect(firstAttempt).rejects.toMatchObject({ name: 'ErrorCenterError' })
    expect(VideoScriptLoader.isLoaded(url)).toBe(false)
    expect(document.head.querySelector('script')).toBeNull()

    const retryAttempt = VideoScriptLoader.load(url)
    const retryScript = document.head.querySelector('script') as HTMLScriptElement
    expect(retryScript).not.toBeNull()
    retryScript.dispatchEvent(new Event('load'))
    await retryAttempt
    expect(VideoScriptLoader.isLoaded(url)).toBe(true)
  })
})
