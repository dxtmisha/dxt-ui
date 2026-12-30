// @vitest-environment node
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, it } from 'vitest'
import { registerVideoProviders } from '../../../functions/videoProviderList'
import { parseVideoTime } from '../../../functions/parseVideoTime'
import { VideoProviders } from '../../Video/VideoProviders'
import { VideoScriptLoader } from '../../Video/VideoScriptLoader'

describe('All video providers parsing and SSR safety', () => {
  afterEach(() => {
    VideoProviders.reset()
    VideoScriptLoader.reset()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
  })

  it('parses compound and colon video timestamps', () => {
    expect(parseVideoTime(45)).toBe(45)
    expect(parseVideoTime('90s')).toBe(90)
    expect(parseVideoTime('1h2m3s')).toBe(3723)
    expect(parseVideoTime('02:30')).toBe(150)
    expect(parseVideoTime('01:02:03')).toBe(3723)
    expect(parseVideoTime(-5)).toBeUndefined()
    expect(parseVideoTime('invalid')).toBeUndefined()
  })

  it.each([
    {
      name: 'direct',
      url: 'https://cdn.example.com/demo.mp4',
      expectedControl: true,
      expectedTag: 'video',
      expectedUrlPart: 'https://cdn.example.com/demo.mp4'
    },
    {
      name: 'youtube',
      url: 'https://youtu.be/dQw4w9WgXcQ?t=1m30s',
      expectedControl: true,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      name: 'vimeo',
      url: 'https://vimeo.com/123456789/abcdef1234',
      expectedControl: true,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://player.vimeo.com/video/123456789?h=abcdef1234'
    },
    {
      name: 'dailymotion',
      url: 'https://www.dailymotion.com/video/x84sh87',
      expectedControl: false,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://geo.dailymotion.com/player.html?video=x84sh87'
    },
    {
      name: 'dailymotion',
      url: 'https://geo.dailymotion.com/player/x8lr5.html?video=x84sh87',
      expectedControl: true,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://geo.dailymotion.com/player/x8lr5.html?video=x84sh87'
    },
    {
      name: 'twitch',
      url: 'https://www.twitch.tv/videos/123456789',
      expectedControl: true,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://player.twitch.tv/?video=123456789'
    },
    {
      name: 'twitch',
      url: 'https://clips.twitch.tv/AwesomeClipSlug',
      expectedControl: false,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://clips.twitch.tv/embed?clip=AwesomeClipSlug'
    },
    {
      name: 'wistia',
      url: 'https://home.wistia.com/medias/abcde12345',
      expectedControl: true,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://fast.wistia.net/embed/iframe/abcde12345'
    },
    {
      name: 'tiktok',
      url: 'https://www.tiktok.com/@user/video/6718335390845095173',
      expectedControl: true,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://www.tiktok.com/player/v1/6718335390845095173'
    },
    {
      name: 'bunny-stream',
      url: 'https://iframe.mediadelivery.net/embed/12345/abcd-efgh',
      expectedControl: true,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://player.mediadelivery.net/embed/12345/abcd-efgh'
    },
    {
      name: 'cloudflare-stream',
      url: 'https://customer-abc123.cloudflarestream.com/uid12345/iframe',
      expectedControl: true,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://customer-abc123.cloudflarestream.com/uid12345/iframe'
    },
    {
      name: 'vk',
      url: 'https://vkvideo.ru/video-22822305_456241864?hash=xyz123',
      expectedControl: true,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://vk.com/video_ext.php?oid=-22822305&id=456241864&hash=xyz123'
    },
    {
      name: 'rutube',
      url: 'https://rutube.ru/video/private/c6bc4d620b1fe9618a2a4d0f1d8c1d4c/?p=secret99',
      expectedControl: true,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://rutube.ru/play/embed/c6bc4d620b1fe9618a2a4d0f1d8c1d4c?p=secret99'
    },
    {
      name: 'kinescope',
      url: 'https://kinescope.io/embed/2026abcd1234',
      expectedControl: true,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://kinescope.io/embed/2026abcd1234'
    },
    {
      name: 'ok',
      url: 'https://ok.ru/video/1671026379292',
      expectedControl: false,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://ok.ru/videoembed/1671026379292'
    },
    {
      name: 'dzen',
      url: 'https://dzen.ru/video/watch/vkwv7h1XubhU',
      expectedControl: false,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://dzen.ru/embed/vkwv7h1XubhU'
    },
    {
      name: 'bilibili',
      url: 'https://www.bilibili.com/video/BV12s411X7z3?p=2&t=30',
      expectedControl: false,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://player.bilibili.com/player.html?isOutside=true&bvid=BV12s411X7z3&p=2'
    },
    {
      name: 'youku',
      url: 'https://v.youku.com/v_show/id_XMTg3Nzg4MzY4NA==.html',
      expectedControl: false,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://player.youku.com/embed/XMTg3Nzg4MzY4NA=='
    },
    {
      name: 'tencent',
      url: 'https://v.qq.com/x/page/a00269ix3l8.html',
      expectedControl: false,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://v.qq.com/txp/iframe/player.html?vid=a00269ix3l8'
    },
    {
      name: 'douyin',
      url: 'https://www.douyin.com/video/7458617091420114236',
      expectedControl: false,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://open.douyin.com/player/video?vid=7458617091420114236'
    },
    {
      name: 'iqiyi',
      url: 'https://www.iq.com/play/example-show-1a2b3c4d',
      expectedControl: false,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://open.iqiyi.com/developer/player_js/coopPlayerIndex.html?vid=1a2b3c4d'
    },
    {
      name: 'facebook',
      url: 'https://www.facebook.com/facebook/videos/12345678901234/',
      expectedControl: false,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://www.facebook.com/plugins/video.php?href='
    },
    {
      name: 'loom',
      url: 'https://www.loom.com/share/f123cf3413a3496684019092367b3401',
      expectedControl: false,
      expectedTag: 'iframe',
      expectedUrlPart: 'https://www.loom.com/embed/f123cf3413a3496684019092367b3401'
    }
  ])('detects $name ($url) and builds safe SSR embed descriptors', ({
    name,
    url,
    expectedControl,
    expectedTag,
    expectedUrlPart
  }) => {
    registerVideoProviders()
    const controller = VideoProviders.create(url)

    expect(controller).toBeDefined()
    expect(controller?.getProviderName()).toBe(name)
    expect(controller?.isValid()).toBe(true)
    expect(controller?.isControl()).toBe(expectedControl)

    const descriptor = controller?.getEmbedDescriptor()
    expect(descriptor?.tag).toBe(expectedTag)
    expect(descriptor?.url).toContain(expectedUrlPart)
    expect(descriptor?.html).toContain(`<${expectedTag} `)
  })

  it('rejects non-Facebook href inside Facebook plugins/video.php URLs', () => {
    registerVideoProviders()
    const match = VideoProviders.detect('https://www.facebook.com/plugins/video.php?href=https://evil.example/video')
    expect(match).toBeUndefined()
  })

  it('rejects non-http(s) protocols, invalid Bunny/Cloudflare IDs, and unsafe Cloudflare poster URLs', () => {
    registerVideoProviders()
    expect(VideoProviders.detect('ftp://bilibili.com/video/BV12s411X7z3')).toBeUndefined()
    expect(VideoProviders.detect('https://iframe.mediadelivery.net/embed/not-a-number/abcd-efgh')).toBeUndefined()
    expect(VideoProviders.detect('https://customer-abc123.cloudflarestream.com/short/iframe')).toBeUndefined()

    const cloudflare = VideoProviders.create(
      'https://customer-abc123.cloudflarestream.com/uid12345/iframe',
      undefined,
      { poster: 'javascript:alert(1)' }
    )
    expect(cloudflare?.getEmbedUrl()).not.toContain('javascript:')
  })

  it('rejects non-http(s) schemes across all URL-based providers', () => {
    registerVideoProviders()
    const nonHttpUrls = [
      'ftp://www.youtube.com/watch?v=dQw4w9WgXcQ',
      'ftp://vimeo.com/123456789',
      'ftp://www.dailymotion.com/video/x84sh87',
      'ftp://www.twitch.tv/videos/123456789',
      'ftp://home.wistia.com/medias/abcde12345',
      'ftp://www.tiktok.com/@user/video/6718335390845095173',
      'ftp://vkvideo.ru/video-22822305_456241864',
      'ftp://rutube.ru/video/c6bc4d620b1fe9618a2a4d0f1d8c1d4c/',
      'ftp://kinescope.io/embed/2026abcd1234',
      'ftp://ok.ru/video/1671026379292',
      'ftp://dzen.ru/video/watch/vkwv7h1XubhU',
      'ftp://v.youku.com/v_show/id_XMTg3Nzg4MzY4NA==.html',
      'ftp://v.qq.com/x/page/a00269ix3l8.html',
      'ftp://www.douyin.com/video/7458617091420114236',
      'ftp://www.iq.com/play/example-show-1a2b3c4d',
      'ftp://www.facebook.com/facebook/videos/12345678901234/',
      'ftp://www.loom.com/share/f123cf3413a3496684019092367b3401'
    ]

    for (const url of nonHttpUrls) {
      expect(VideoProviders.detect(url)).toBeUndefined()
    }
  })

  it('sanitizes invalid provider IDs, hashes, colors, hd hints, and extracts Loom startTime', () => {
    registerVideoProviders()

    const dailymotion = VideoProviders.create(
      'https://www.dailymotion.com/video/x84sh87',
      undefined,
      { providerOptions: { dailymotion: { playerId: '../evil' } } }
    )
    expect(dailymotion?.isControl()).toBe(false)
    expect(dailymotion?.getEmbedUrl()).not.toContain('../evil')
    expect(dailymotion?.getEmbedUrl()).toContain('https://geo.dailymotion.com/player.html?video=x84sh87')

    expect(VideoProviders.detect('https://clips.twitch.tv/invalid$slug')).toBeUndefined()
    expect(VideoProviders.detect('https://www.twitch.tv/ab/clip/AwesomeClipSlug')).toBeUndefined()
    expect(VideoProviders.detect('https://fb.watch/invalid$slug')).toBeUndefined()
    expect(VideoProviders.detect('https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/privacy')).toBeUndefined()
    expect(VideoProviders.detect('https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/facebook/videos/123')).toBeUndefined()
    expect(VideoProviders.detect('https://open.iqiyi.com/developer/player_js/coopPlayerIndex.html?vid=bad$id')).toBeUndefined()

    const vimeo = VideoProviders.create(
      'https://vimeo.com/123456789/bad!hash',
      undefined,
      { providerOptions: { vimeo: { color: 'not-a-color' } } }
    )
    expect(vimeo?.getEmbedUrl()).not.toContain('bad!hash')
    expect(vimeo?.getEmbedUrl()).not.toContain('color=')

    const rutube = VideoProviders.create(
      'https://rutube.ru/video/c6bc4d620b1fe9618a2a4d0f1d8c1d4c/',
      undefined,
      { providerOptions: { rutube: { skinColor: 'javascript:1', stopTime: -10 } } }
    )
    expect(rutube?.getEmbedUrl()).not.toContain('skinColor=')
    expect(rutube?.getEmbedUrl()).not.toContain('stopTime=')

    const vk = VideoProviders.create(
      'https://vkvideo.ru/video-22822305_456241864',
      undefined,
      { providerOptions: { vk: { hd: 99 } } }
    )
    expect(vk?.getEmbedUrl()).toContain('hd=2')

    const loom = VideoProviders.create('https://www.loom.com/share/f123cf3413a3496684019092367b3401?t=45')
    expect(loom?.getEmbedUrl()).toContain('t=45')
  })

  it('rejects script loading cleanly in Node SSR runtime', async () => {
    ErrorCenter.setIsConsole(false)
    await expect(VideoScriptLoader.load('https://example.com/sdk.js')).rejects.toMatchObject({
      name: 'ErrorCenterError'
    })
  })
})
