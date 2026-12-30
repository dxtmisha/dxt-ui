# @dxtmisha/video

Framework-agnostic, headless video control and embed library for DXT UI. Plain TypeScript classes with no UI layer or framework dependency.

Works with direct HTML5 video files as well as popular video hosting platforms across global, America, Europe, Russia, China, and Vietnam markets.

## Core Pattern

Every controller extends `VideoAbstract`. Always check `isControl()` first:

- When `isControl()` is `true`, mount and drive playback programmatically (`play()`, `pause()`, `stop()`, `seek()`, `setVolume()`, `setMuted()`, `setPlaybackRate()`, `setLoop()`, fullscreen, Picture-in-Picture, and typed events).
- When `isControl()` is `false`, call `getEmbedCode()` (or `getEmbedDescriptor()`) to get safe HTML embed markup (`<iframe>` or `<video>`). You may also call `mount(element)` to insert the standard iframe directly.

## Installation

```bash
npm install @dxtmisha/video
```

## Quick Start

```typescript
import { Video, registerVideoProviders } from '@dxtmisha/video'

registerVideoProviders()

const container = document.getElementById('player') ?? undefined
const video = new Video('https://www.youtube.com/watch?v=dQw4w9WgXcQ', container, {
  muted: true,
  controls: true
})

if (video.isControl()) {
  video.on('play', ({ currentTime }) => console.log('Playing at', currentTime))
  await video.mount()
  await video.play()
  await video.seek(30)
} else {
  const html = video.getEmbedCode({ width: '100%', height: 360 })
  container?.insertAdjacentHTML('beforeend', html)
}
```

## Selective (Tree-Shakeable) Provider Registration

Just like `AiProviders` in `@dxtmisha/ai`, you can register only the providers you need:

```typescript
import {
  Video,
  VideoProviders,
  videoProviderDirect,
  videoProviderYouTube,
  videoProviderRutube
} from '@dxtmisha/video'

VideoProviders.addList({
  direct: videoProviderDirect,
  youtube: videoProviderYouTube,
  rutube: videoProviderRutube
})

const video = new Video('https://rutube.ru/video/c6bc4d620b1fe9618a2a4d0f1d8c1d4c/')
```

## Supported Providers

| Provider | Class | Regions | Control API | Mechanism |
| --- | --- | --- | --- | --- |
| `direct` | `VideoDirect` | Global, America, Europe, Russia, China, Vietnam | Yes | Native HTML5 `<video>` |
| `youtube` | `VideoYouTube` | Global, America, Europe, Vietnam | Yes | YouTube IFrame Player API |
| `vimeo` | `VideoVimeo` | Global, America, Europe, Vietnam | Yes | Vimeo `player.js` SDK |
| `dailymotion` | `VideoDailymotion` | Global, Europe, Vietnam | Dynamic (`playerId`) | Dailymotion Web SDK / standard iframe |
| `twitch` | `VideoTwitch` | Global, America, Europe | Dynamic (VOD/live) | Twitch Player JS API / clip iframe |
| `wistia` | `VideoWistia` | Global, America, Europe | Yes | Wistia `E-v1.js` (`_wq`) |
| `tiktok` | `VideoTikTok` | Global, America, Europe, Vietnam | Yes | TikTok Embed Player v1 `postMessage` |
| `bunny-stream` | `VideoBunnyStream` | Global, Europe, Vietnam | Yes | Player.js SDK |
| `cloudflare-stream` | `VideoCloudflareStream` | Global, America, Europe, Vietnam | Yes | Cloudflare Stream SDK |
| `vk` | `VideoVk` | Russia | Yes | `VK.VideoPlayer` JS API (`js_api=1`) |
| `rutube` | `VideoRutube` | Russia | Yes | Rutube iframe `postMessage` API |
| `kinescope` | `VideoKinescope` | Russia, Europe | Yes | Kinescope Iframe Player API |
| `ok` | `VideoOk` | Russia | Embed only | Standard iframe |
| `dzen` | `VideoDzen` | Russia | Embed only | Standard iframe |
| `bilibili` | `VideoBilibili` | China | Embed only | Standard iframe |
| `youku` | `VideoYouku` | China | Embed only | Standard iframe |
| `tencent` | `VideoTencent` | China | Embed only | Standard iframe |
| `douyin` | `VideoDouyin` | China | Embed only | Standard iframe |
| `iqiyi` | `VideoIqiyi` | China, Vietnam | Embed only | Standard iframe |
| `facebook` | `VideoFacebook` | Global, America, Europe, Vietnam | Embed only | Standard iframe |
| `loom` | `VideoLoom` | Global, America, Europe | Embed only | Standard iframe |

## Direct Class Usage

```typescript
import { VideoYouTube, VideoBilibili } from '@dxtmisha/video'

const youTube = new VideoYouTube('https://youtu.be/dQw4w9WgXcQ')
console.log(youTube.isControl()) // true
console.log(youTube.getEmbedUrl())

const bilibili = new VideoBilibili('https://www.bilibili.com/video/BV12s411X7z3')
console.log(bilibili.isControl()) // false
console.log(bilibili.getEmbedCode())
```

## Error Handling & SSR Safety

- All runtime, listener, mount, control, and unknown-provider errors are reported through `ErrorCenter` from `@dxtmisha/functional-basic` (`group: 'video'`).
- URL parsing, `isControl()`, `getCapabilities()`, `getEmbedUrl()`, `getEmbedAttributes()`, `getEmbedCode()`, and `getEmbedDescriptor()` are fully SSR-safe in Node.js.
- All embed URLs and HTML attributes are validated and escaped to prevent `javascript:` URLs and inline `on*` event handler injection.

## License

[MIT](LICENSE)
