// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { VideoConfig } from '../VideoConfig'
import { VideoEmbed } from '../VideoEmbed'

describe('VideoEmbed', () => {
  it('validates URL safety strictly', () => {
    expect(VideoEmbed.isSafeUrl('https://www.youtube.com/embed/dQw4w9WgXcQ')).toBe(true)
    expect(VideoEmbed.isSafeUrl('//player.bilibili.com/player.html?bvid=BV123')).toBe(true)
    expect(VideoEmbed.isSafeUrl('/videos/demo.mp4')).toBe(true)
    expect(VideoEmbed.isSafeUrl('blob:https://example.com/123', true)).toBe(true)
    expect(VideoEmbed.isSafeUrl('blob:https://example.com/123', false)).toBe(false)
    expect(VideoEmbed.isSafeUrl('data:video/mp4;base64,AAAA', true)).toBe(true)
    expect(VideoEmbed.isSafeUrl('data:text/html,<script>alert(1)</script>', true)).toBe(false)
    expect(VideoEmbed.isSafeUrl('javascript:alert(1)', true)).toBe(false)
    expect(VideoEmbed.isSafeUrl('vbscript:msgbox(1)', true)).toBe(false)
    expect(VideoEmbed.isSafeUrl('https://example.com/\nfoo')).toBe(false)
  })

  it('strips unsafe event handler attributes and escapes values in HTML', () => {
    const attributes = VideoEmbed.buildIframeAttributes(
      'https://player.vimeo.com/video/123456',
      {
        title: 'Demo "Video" <script>',
        className: 'player-frame',
        attributes: {
          'src': 'https://evil.example/override',
          'onclick': 'alert(1)',
          'data-testid': 'vimeo-embed',
          'data-hidden': false
        }
      }
    )

    expect(attributes.src).toBe('https://player.vimeo.com/video/123456')
    expect(attributes.onclick).toBeUndefined()
    expect(attributes['data-hidden']).toBe(false)

    const html = VideoEmbed.buildHtml('iframe', attributes)
    expect(html).toContain('title="Demo &quot;Video&quot; &lt;script&gt;"')
    expect(html).toContain('data-testid="vimeo-embed"')
    expect(html).not.toContain('onclick')
    expect(html).not.toContain('data-hidden')
    expect(html).not.toContain('evil.example')
  })

  it('returns empty HTML when source URL is unsafe and builds safe video markup', () => {
    expect(VideoEmbed.buildHtml('iframe', { src: 'javascript:alert(1)' })).toBe('')

    const config = new VideoConfig({
      autoplay: true,
      muted: true,
      poster: 'javascript:alert(1)',
      preload: 'metadata'
    })
    const videoAttributes = VideoEmbed.buildVideoAttributes('https://cdn.example.com/demo.mp4', config)
    expect(videoAttributes.poster).toBeUndefined()
    expect(VideoEmbed.buildHtml('video', videoAttributes)).toContain('<video src="https://cdn.example.com/demo.mp4"')
  })

  it('blocks srcdoc, blob:javascript, backslash protocol-relative URLs, prototype keys, and unsafe poster attributes', () => {
    expect(VideoEmbed.isSafeUrl('blob:javascript:alert(1)', true)).toBe(false)
    expect(VideoEmbed.isSafeUrl('blob:https://example.com/abc', true)).toBe(true)
    expect(VideoEmbed.isSafeUrl('/\\evil.example/video')).toBe(false)

    const iframeAttributes = VideoEmbed.buildIframeAttributes('https://player.vimeo.com/video/123', {
      attributes: {
        srcdoc: '<script>alert(1)</script>',
        constructor: 'polluted',
        prototype: 'polluted',
        poster: 'javascript:alert(1)'
      }
    })

    expect(iframeAttributes.srcdoc).toBeUndefined()
    expect(Object.prototype.hasOwnProperty.call(iframeAttributes, 'constructor')).toBe(false)
    expect(Object.prototype.hasOwnProperty.call(iframeAttributes, 'prototype')).toBe(false)
    expect(iframeAttributes.poster).toBeUndefined()

    const config = new VideoConfig()
    const videoAttributes = VideoEmbed.buildVideoAttributes('https://cdn.example.com/demo.mp4', config, {
      allow: 'autoplay',
      allowFullscreen: true,
      loading: 'lazy',
      referrerPolicy: 'no-referrer',
      sandbox: 'allow-scripts'
    })

    expect(videoAttributes.allow).toBeUndefined()
    expect(videoAttributes.allowfullscreen).toBeUndefined()
    expect(videoAttributes.loading).toBeUndefined()
    expect(videoAttributes.referrerpolicy).toBeUndefined()
    expect(videoAttributes.sandbox).toBeUndefined()
  })
})
