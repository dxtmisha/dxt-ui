# Changelog

All notable changes to `@dxtmisha/video` will be documented in this file.

## [0.1.0] - 2026-12-30

### Added
- Initial package scaffolding via `npm run package-library`.
- Framework-agnostic `VideoAbstract` base class, `VideoEmbedAbstract` embed-only base class, `Video` facade, `VideoProviders` registry, `VideoConfig`, `VideoState`, `VideoEvents`, `VideoEmbed`, and `VideoScriptLoader`.
- Direct HTML5 video provider (`VideoDirect`) with full playback, volume, rate, loop, fullscreen, and Picture-in-Picture control.
- API-controlled hosting providers: YouTube, Vimeo, Dailymotion (dynamic when `playerId` is present), Twitch (dynamic for VOD/live vs clip), Wistia, TikTok (`postMessage` v1), Bunny Stream (Player.js), Cloudflare Stream, VK Video, Rutube (`postMessage`), and Kinescope.
- Standard embed-only hosting providers (`isControl() === false`): OK.ru, Dzen, Bilibili, Youku, Tencent Video, Douyin, iQIYI, Facebook Video, and Loom.
- Tree-shakeable provider descriptors and bulk registration helpers (`getVideoProviderList`, `registerVideoProviders`).
